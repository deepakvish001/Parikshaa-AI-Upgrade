class Effect:
    def begin(self):
        raise NotImplementedError

    def end(self):
        raise NotImplementedError

    def level_at(self, second):
        raise NotImplementedError

    def raise_(self, by):
        raise NotImplementedError

    def piece(self, start, stop):
        raise NotImplementedError


class Fade(Effect):
    def __init__(self, begin, end, level, step):
        self._begin, self._end, self._level, self._step = begin, end, level, step

    def begin(self):
        return self._begin

    def end(self):
        return self._end

    def level_at(self, second):
        if not self._begin <= second < self._end:
            return 0
        return self._level + self._step * (second - self._begin)

    def raise_(self, by):
        self._level += by

    def piece(self, start, stop):
        b, e = max(self._begin, start), min(self._end, stop)
        return Fade(b - start, e - start, self.level_at(b), self._step) if b < e else None


class Steady(Fade):
    def __init__(self, begin, end, level):
        super().__init__(begin, end, level, 0)


class Clip:
    def __init__(self, name, length, effects):
        self.name, self.length = name, length
        self.effects = effects

    def add(self, effect):
        self.effects.append(effect.piece(0, self.length))

    def pieces(self, start, stop):
        parts = [e.piece(start, stop) if isinstance(e, Fade) else e if start == 0 else None for e in self.effects]
        return [p for p in parts if p is not None]

    def cut(self, at, second):
        rest = Clip(second, self.length - at, self.pieces(at, self.length))
        self.effects = self.pieces(0, at)
        self.length = at
        return rest


class Timeline:
    def __init__(self):
        self._clips = []

    def _find(self, name):
        return next((c for c in self._clips if c.name == name), None)

    def add_clip(self, name, length):
        if self._find(name):
            return False
        self._clips.append(Clip(name, length, []))
        return True

    def add_effect(self, clip, effect):
        c = self._find(clip)
        if c is None or effect.end() > c.length:
            return False
        c.add(effect)
        return True

    def split(self, name, at, second):
        c = self._find(name)
        if c is None or not 0 < at < c.length or self._find(second):
            return False
        self._clips.insert(self._clips.index(c) + 1, c.cut(at, second))
        return True

    def boost(self, name, by):
        c = self._find(name)
        if c is None:
            return False
        for e in c.effects:
            e.raise_(by)
        return True

    def remove(self, name):
        c = self._find(name)
        if c is None:
            return False
        self._clips.remove(c)
        return True

    def level_at(self, second):
        for c in self._clips:
            if second < c.length:
                return sum(e.level_at(second) for e in c.effects)
            second -= c.length
        return 0

    def clips(self):
        texts, start = [], 0
        for c in self._clips:
            texts.append(f"{c.name}:{start}-{start + c.length}")
            start += c.length
        return texts

    def effects(self, name):
        c = self._find(name)
        return [f"{e.begin()}-{e.end()}" for e in c.effects] if c else []


# ---- The program around your classes. ----
class Blink(Effect):
    def __init__(self, begin, end, level, origin):
        self._begin, self._end, self._level, self._origin = begin, end, level, origin

    def begin(self):
        return self._begin

    def end(self):
        return self._end

    def level_at(self, second):
        lit = self._begin <= second < self._end and (second - self._origin) % 2 == 0
        return self._level if lit else 0

    def raise_(self, by):
        self._level += by

    def piece(self, start, stop):
        b, e = max(self._begin, start), min(self._end, stop)
        return Blink(b - start, e - start, self._level, self._origin - start) if b < e else None


def main():
    films, made = {"main": Timeline()}, {}
    film = films["main"]
    for _ in range(int(input())):
        name, *w = input().split()
        a = [int(x) if x.isdigit() else x for x in w]
        if name == "open":
            film = films.setdefault(w[0], Timeline())
        elif name == "steady":
            made[w[0]] = Steady(a[1], a[2], a[3])
        elif name == "fade":
            made[w[0]] = Fade(a[1], a[2], a[3], a[4])
        elif name == "blink":
            made[w[0]] = Blink(a[1], a[2], a[3], a[1])
        elif name == "raise":
            made[w[0]].raise_(a[1])
        elif name == "level":
            print(film.level_at(a[0]))
        elif name in ("clips", "effects"):
            print(" ".join(film.clips() if name == "clips" else film.effects(w[0])) or "-")
        else:
            if name == "clip":
                done = film.add_clip(w[0], a[1])
            elif name == "put":
                done = film.add_effect(w[0], made[w[1]])
            elif name == "split":
                done = film.split(w[0], a[1], w[2])
            elif name == "boost":
                done = film.boost(w[0], a[1])
            else:
                done = film.remove(w[0])
            print("yes" if done else "no")


main()
