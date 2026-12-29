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
    def __init__(self):
        self._on, self._level = False, 10

    def is_on(self):
        return self._on

    def power(self, on):
        self._on = on

    def level(self):
        return self._level

    def set_level(self, level):
        self._level = max(0, min(40, level))

    def top_level(self):
        return 40


class Fan(Device):
    def __init__(self):
        self._on, self._level = False, 1

    def is_on(self):
        return self._on

    def power(self, on):
        self._on = on
        if not on:
            self._level = 1

    def level(self):
        return self._level

    def set_level(self, level):
        self._level = max(1, min(5, level))

    def top_level(self):
        return 5


class Remote:
    def __init__(self, device):
        self._device = device

    def press(self):
        self._on = not getattr(self, "_on", False)
        self._device.power(self._on)
        return self._on

    def up(self):
        d = self._device
        if d.is_on() and d.level() < d.top_level():
            d.set_level(d.level() + 1)
        return d.level()

    def down(self):
        d = self._device
        if d.is_on() and d.level() > 0:
            d.set_level(d.level() - 1)
        return d.level()


class SmartRemote(Remote):
    def __init__(self, device):
        super().__init__(device)
        self._kept = None

    def _give_back(self):
        if self._kept is not None:
            self._device.set_level(self._kept)
            self._kept = None

    def press(self):
        self._kept = None
        return super().press()

    def up(self):
        if self._device.is_on():
            self._give_back()
        return super().up()

    def down(self):
        if self._device.is_on():
            self._give_back()
        return super().down()

    def mute(self):
        if self._device.is_on():
            if self._kept is None:
                self._kept = self._device.level()
                self._device.set_level(0)
            else:
                self._give_back()
        return self._device.level()

    def jump(self, level):
        self._kept = None
        if not self._device.is_on():
            self._device.power(True)
        self._device.set_level(min(level, self._device.top_level()))
        return self._device.level()

    def connect(self, device):
        self._give_back()
        self._device = device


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
