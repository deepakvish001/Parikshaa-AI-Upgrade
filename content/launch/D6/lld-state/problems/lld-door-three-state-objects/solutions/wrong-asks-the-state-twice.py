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
        return "open"

    def close(self):
        return ClosedState()


class ClosedState(DoorState):
    def name(self):
        return "closed"

    def open(self):
        return OpenState()

    def lock(self):
        return LockedState()


class LockedState(DoorState):
    def name(self):
        return "locked"

    def unlock(self):
        return ClosedState()


class Door:
    def __init__(self, start):
        self._state = start

    def _move(self, following):
        if following is None:
            return False
        self._state = following
        return True

    def open(self):
        if self._state.open() is None:
            return False
        return self._move(self._state.open())

    def close(self):
        return self._move(self._state.close())

    def lock(self):
        return self._move(self._state.lock())

    def unlock(self):
        return self._move(self._state.unlock())

    def state(self):
        return self._state.name()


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
