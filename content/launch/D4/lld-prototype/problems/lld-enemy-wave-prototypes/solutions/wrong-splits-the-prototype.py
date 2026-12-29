class Change:
    def apply(self, enemy):
        raise NotImplementedError


import copy


class Enemy:
    def __init__(self, origin, health, speed):
        self._origin = self._title = origin
        self._health, self._speed = health, speed

    def origin(self):
        return self._origin

    def title(self):
        return self._title

    def health(self):
        return self._health

    def speed(self):
        return self._speed

    def rename(self, title):
        self._title = title

    def set_speed(self, speed):
        self._speed = speed

    def hurt(self, damage):
        self._health = max(0, self._health - damage)

    def clone(self):
        return copy.copy(self)


class Spawner:
    def __init__(self):
        self._waves = {}
        self._enemies = []

    def add_wave(self, prototype):
        if prototype.origin() in self._waves:
            return False
        self._waves[prototype.origin()] = prototype.clone()
        return True

    def spawn(self, origin, change):
        if origin not in self._waves:
            return None
        enemy = self._waves[origin].clone()
        change.apply(enemy)
        return self._enter(enemy)

    def split(self, enemy):
        return self._enter(self._waves[enemy.origin()].clone()) if enemy.health() > 0 else None

    def _enter(self, enemy):
        self._enemies.append(enemy)
        return enemy

    def made(self, origin):
        return sum(e.origin() == origin for e in self._enemies)

    def alive(self, origin):
        return sum(e.origin() == origin and e.health() > 0 for e in self._enemies)


# ---- The program around your classes. ----
class Faster(Change):
    def __init__(self, value):
        self.value = int(value)

    def apply(self, enemy):
        enemy.set_speed(enemy.speed() + self.value)


class Weaker(Change):
    def __init__(self, value):
        self.value = int(value)

    def apply(self, enemy):
        enemy.hurt(self.value)


class Named(Change):
    def __init__(self, value):
        self.value = value

    def apply(self, enemy):
        enemy.rename(self.value)


def main():
    kinds = {"fast": Faster, "weak": Weaker, "named": Named}
    spawner, enemies = Spawner(), []

    def show(enemy):
        print(f"{enemy.title()} {enemy.health()} {enemy.speed()}" if enemy else "none")

    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            spawner, enemies = Spawner(), []
        elif name == "wave":
            mine = Enemy(a[0], int(a[1]), int(a[2]))
            print("yes" if spawner.add_wave(mine) else "no")
            mine.rename("used")
            mine.hurt(1)
        elif name == "made":
            print(spawner.made(a[0]))
        elif name == "alive":
            print(spawner.alive(a[0]))
        else:
            i = 0 if name == "spawn" else int(a[0])
            enemy = enemies[i - 1] if 1 <= i <= len(enemies) else None
            if name == "spawn":
                enemy = spawner.spawn(a[0], kinds[a[1]](a[2]))
            elif name == "split" and enemy:
                enemy = spawner.split(enemy)
            elif name == "hurt" and enemy:
                enemy.hurt(int(a[1]))
                continue
            if enemy and name != "show":
                enemies.append(enemy)
            show(enemy)


main()
