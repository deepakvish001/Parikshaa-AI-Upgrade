class Device:
    def is_on(self):
        raise NotImplementedError

    def power(self, on):
        raise NotImplementedError

    def level(self):
        raise NotImplementedError

    def set_level(self, level):
        raise NotImplementedError

    def top_level(self):
        raise NotImplementedError


class Tv(Device):
    def is_on(self):
        return False  # TODO

    def power(self, on):
        pass

    def level(self):
        return 0

    def set_level(self, level):
        pass

    def top_level(self):
        return 0


class Fan(Device):
    def is_on(self):
        return False

    def power(self, on):
        pass

    def level(self):
        return 0

    def set_level(self, level):
        pass

    def top_level(self):
        return 0


class Remote:
    def __init__(self, device):
        pass

    def press(self):
        return False

    def up(self):
        return 0

    def down(self):
        return 0


class SmartRemote(Remote):
    def mute(self):
        return 0

    def jump(self, level):
        return 0

    def connect(self, device):
        pass


# ---- The program around your classes. ----
class Heater(Device):
    def __init__(self):
        self.on, self.now = False, 4

    def is_on(self):
        return self.on

    def power(self, on):
        self.on = on
        print("heater power", "on" if on else "off")

    def level(self):
        return self.now

    def set_level(self, level):
        self.now = level
        print("heater level", level)

    def top_level(self):
        return 9


def main():
    devices, remotes = {}, {}
    kinds = {"tv": Tv, "fan": Fan, "heater": Heater}
    for _ in range(int(input())):
        name, key, *a = input().split()
        if name in kinds:
            devices[key] = kinds[name]()
        elif name == "basic":
            remotes[key] = Remote(devices[a[0]])
        elif name == "smart":
            remotes[key] = SmartRemote(devices[a[0]])
        elif name == "press":
            print("on" if remotes[key].press() else "off")
        elif name == "up":
            print(remotes[key].up())
        elif name == "down":
            print(remotes[key].down())
        elif name == "mute":
            print(remotes[key].mute())
        elif name == "jump":
            print(remotes[key].jump(int(a[0])))
        elif name == "connect":
            remotes[key].connect(devices[a[0]])
        else:
            print("on" if devices[key].is_on() else "off", devices[key].level())


main()
