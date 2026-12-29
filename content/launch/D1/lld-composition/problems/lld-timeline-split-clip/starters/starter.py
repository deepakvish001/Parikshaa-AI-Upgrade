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


class Steady(Effect):
    def __init__(self, begin, end, level):
        pass  # TODO

    def begin(self):
        return 0

    def end(self):
        return 0

    def level_at(self, second):
        return 0

    def raise_(self, by):
        pass

    def piece(self, start, stop):
        return None


class Fade(Effect):
    def __init__(self, begin, end, level, step):
        pass

    def begin(self):
        return 0

    def end(self):
        return 0

    def level_at(self, second):
        return 0

    def raise_(self, by):
        pass

    def piece(self, start, stop):
        return None


class Timeline:
    def add_clip(self, name, length):
        return False

    def add_effect(self, clip, effect):
        return False

    def split(self, name, at, second):
        return False

    def boost(self, name, by):
        return False

    def remove(self, name):
        return False

    def level_at(self, second):
        return 0

    def clips(self):
        return []

    def effects(self, name):
        return []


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
