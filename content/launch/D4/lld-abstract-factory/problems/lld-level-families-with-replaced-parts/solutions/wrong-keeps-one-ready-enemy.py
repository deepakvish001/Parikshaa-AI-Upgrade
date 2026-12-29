class Enemy:
    def name(self):
        raise NotImplementedError

    def hit(self, force):
        raise NotImplementedError


class Ground:
    def name(self):
        raise NotImplementedError

    def force(self, damage):
        raise NotImplementedError


class Prize:
    def name(self):
        raise NotImplementedError

    def coins(self):
        raise NotImplementedError


class WorldKit:
    def make_enemy(self):
        raise NotImplementedError

    def make_ground(self):
        raise NotImplementedError

    def make_prize(self):
        raise NotImplementedError


class Beast(Enemy):
    def __init__(self, name, strength):
        self._name, self._strength = name, strength

    def name(self):
        return self._name

    def hit(self, force):
        self._strength = max(0, self._strength - force)
        return self._strength


class Grass(Ground):
    def name(self):
        return "grass"

    def force(self, damage):
        return damage


class Ice(Ground):
    def name(self):
        return "ice"

    def force(self, damage):
        return damage // 2


class Treasure(Prize):
    def __init__(self, name, coins):
        self._name, self._coins = name, coins

    def name(self):
        return self._name

    def coins(self):
        return self._coins


class ForestKit(WorldKit):
    def make_enemy(self):
        return Beast("wolf", 30)

    def make_ground(self):
        return Grass()

    def make_prize(self):
        return Treasure("honey", 10)


class SnowKit(WorldKit):
    def make_enemy(self):
        return Beast("bear", 50)

    def make_ground(self):
        return Ice()

    def make_prize(self):
        return Treasure("gem", 25)


class LevelKit(WorldKit):
    def __init__(self, parent):
        self._parent = parent
        self._enemy_from = self._ground_from = self._prize_from = parent

    def make_enemy(self):
        if self._enemy_from is self._parent:
            return self._parent.make_enemy()
        if getattr(self, "_ready_from", None) is not self._enemy_from:
            self._ready_from, self._ready = self._enemy_from, self._enemy_from.make_enemy()
        return self._ready

    def make_ground(self):
        return self._ground_from.make_ground()

    def make_prize(self):
        return self._prize_from.make_prize()

    def replace_enemy(self, kit):
        self._enemy_from = kit

    def replace_ground(self, kit):
        self._ground_from = kit

    def replace_prize(self, kit):
        self._prize_from = kit

    def restore_enemy(self):
        self._enemy_from = self._parent

    def restore_ground(self):
        self._ground_from = self._parent

    def restore_prize(self):
        self._prize_from = self._parent


class Room:
    def __init__(self, kit):
        self._kit = kit
        self._ground = kit.make_ground()
        self._enemy = kit.make_enemy()
        self._coins = 0

    def look(self):
        return [self._enemy.name(), self._ground.name()]

    def hit(self, damage):
        name = self._enemy.name()
        left = self._enemy.hit(self._ground.force(damage))
        if left > 0:
            return f"{name} {left}"
        prize = self._kit.make_prize()
        self._coins += prize.coins()
        self._enemy = self._kit.make_enemy()
        return f"{name} beaten {prize.name()}"

    def coins(self):
        return self._coins


# ---- The program around your classes. ----
class OwnPart(Enemy, Ground, Prize):
    def __init__(self, name, number, strength):
        self.called, self.number, self.strength = name, number, strength

    def name(self):
        return self.called

    def hit(self, force):
        self.strength = max(0, self.strength - force)
        return self.strength

    def force(self, damage):
        return damage + 1

    def coins(self):
        return self.number


class OwnKit(WorldKit):
    def __init__(self, word, strength):
        self.word, self.strength, self.made = word, strength, 0

    def make(self, part):
        self.made += 1
        return OwnPart(f"{self.word}-{part}-{self.made}", self.made, self.strength)

    def make_enemy(self):
        return self.make("enemy")

    def make_ground(self):
        return self.make("ground")

    def make_prize(self):
        return self.make("prize")


def main():
    kits, rooms, room = [], [], None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "kit":
            if a[0] == "level":
                kits.append(LevelKit(kits[int(a[1]) - 1]))
            elif a[0] == "own":
                kits.append(OwnKit(a[1], int(a[2])))
            else:
                kits.append(ForestKit() if a[0] == "forest" else SnowKit())
        elif name == "replace":
            level, source = kits[int(a[0]) - 1], kits[int(a[2]) - 1]
            {"enemy": level.replace_enemy, "ground": level.replace_ground, "prize": level.replace_prize}[a[1]](source)
        elif name == "restore":
            level = kits[int(a[0]) - 1]
            {"enemy": level.restore_enemy, "ground": level.restore_ground, "prize": level.restore_prize}[a[1]]()
        elif name == "room":
            room = Room(kits[int(a[0]) - 1])
            rooms.append(room)
        elif name == "use":
            room = rooms[int(a[0]) - 1]
        elif name == "look":
            print(" ".join(room.look()))
        elif name == "hit":
            print(room.hit(int(a[0])))
        else:
            print(room.coins())


main()
