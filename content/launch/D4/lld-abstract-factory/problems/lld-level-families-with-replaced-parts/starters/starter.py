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


class ForestKit(WorldKit):
    def make_enemy(self):
        return None  # TODO: also write the enemies, grounds and prizes

    def make_ground(self):
        return None

    def make_prize(self):
        return None


class SnowKit(WorldKit):
    def make_enemy(self):
        return None

    def make_ground(self):
        return None

    def make_prize(self):
        return None


class LevelKit(WorldKit):
    def __init__(self, parent):
        pass

    def make_enemy(self):
        return None

    def make_ground(self):
        return None

    def make_prize(self):
        return None

    def replace_enemy(self, kit):
        pass

    def replace_ground(self, kit):
        pass

    def replace_prize(self, kit):
        pass

    def restore_enemy(self):
        pass

    def restore_ground(self):
        pass

    def restore_prize(self):
        pass


class Room:
    def __init__(self, kit):
        pass

    def look(self):
        return []

    def hit(self, damage):
        return ""

    def coins(self):
        return 0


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
