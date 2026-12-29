class Change:
    def apply(self, enemy):
        raise NotImplementedError


class Enemy:
    def __init__(self, origin, health, speed):
        pass  # TODO

    def origin(self):
        return ""

    def title(self):
        return ""

    def health(self):
        return 0

    def speed(self):
        return 0

    def rename(self, title):
        pass

    def set_speed(self, speed):
        pass

    def hurt(self, damage):
        pass

    def clone(self):
        return None


class Spawner:
    def add_wave(self, prototype):
        return False  # TODO

    def spawn(self, origin, change):
        return None

    def split(self, enemy):
        return None

    def made(self, origin):
        return 0

    def alive(self, origin):
        return 0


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
