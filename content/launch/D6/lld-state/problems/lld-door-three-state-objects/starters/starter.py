class DoorState:
    def name(self):
        raise NotImplementedError

    def open(self):
        return None

    def close(self):
        return None

    def lock(self):
        return None

    def unlock(self):
        return None


class OpenState(DoorState):
    def name(self):
        return ""  # TODO: the name and the allowed actions


class ClosedState(DoorState):
    def name(self):
        return ""


class LockedState(DoorState):
    def name(self):
        return ""


class Door:
    def __init__(self, start):
        pass

    def open(self):
        return False

    def close(self):
        return False

    def lock(self):
        return False

    def unlock(self):
        return False

    def state(self):
        return ""


# ---- The program around your classes. ----
class JammedState(DoorState):
    def __init__(self, pulls):
        self.pulls = pulls

    def name(self):
        return "jammed"

    def open(self):
        self.pulls -= 1
        return OpenState() if self.pulls == 0 else None


def main():
    kinds = {"open": OpenState, "closed": ClosedState, "locked": LockedState}
    doors = {}
    for _ in range(int(input())):
        name, who, *rest = input().split()
        if name == "door":
            doors[who] = Door(kinds[rest[0]]())
        elif name == "jammed":
            doors[who] = Door(JammedState(int(rest[0])))
        elif name == "state":
            print(doors[who].state())
        else:
            door = doors[who]
            action = {"open": door.open, "close": door.close, "lock": door.lock, "unlock": door.unlock}[name]
            print("yes" if action() else "no")


main()
