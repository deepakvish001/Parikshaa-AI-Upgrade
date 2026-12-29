class Lamp:
    def on(self):
        raise NotImplementedError

    def off(self):
        raise NotImplementedError


class Command:
    def run(self):
        raise NotImplementedError


class TurnOn(Command):
    def __init__(self, lamp):
        self._lamp = lamp

    def run(self):
        self._lamp.on()


class TurnOff(Command):
    def __init__(self, lamp):
        self._lamp = lamp

    def run(self):
        self._lamp.off()


class Remote:
    def __init__(self, size):
        self._size = size
        self._buttons = {}

    def program(self, button, command):
        if not 1 <= button <= self._size:
            return False
        self._buttons[button] = command
        return True

    def press(self, button):
        command = self._buttons.get(button)
        if command is None:
            return False
        if isinstance(command, (TurnOn, TurnOff)):
            command.run()
        return True


# ---- The program around your classes. ----
diary = []


class DiaryLamp(Lamp):
    def __init__(self, name):
        self.name = name

    def on(self):
        diary.append(self.name + "-on")

    def off(self):
        diary.append(self.name + "-off")


class Louder(Command):
    volume = 10

    def __init__(self, step):
        self.step = step

    def run(self):
        Louder.volume += self.step
        diary.append(f"volume-{Louder.volume}")


def main():
    remotes = {"a": Remote(5), "b": Remote(2)}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "diary":
            print(" ".join(diary) or "-")
            diary.clear()
            continue
        remote, button = remotes[a[0]], int(a[1])
        if name == "on":
            ok = remote.program(button, TurnOn(DiaryLamp(a[2])))
        elif name == "off":
            ok = remote.program(button, TurnOff(DiaryLamp(a[2])))
        elif name == "louder":
            ok = remote.program(button, Louder(int(a[2])))
        else:
            ok = remote.press(button)
        print("ok" if ok else "no")


main()
