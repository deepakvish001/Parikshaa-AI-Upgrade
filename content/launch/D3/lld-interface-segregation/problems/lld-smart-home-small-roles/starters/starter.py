class Readable:
    def read(self):
        raise NotImplementedError


class Switchable:
    def turn_on(self):
        raise NotImplementedError

    def turn_off(self):
        raise NotImplementedError

    def is_on(self):
        raise NotImplementedError


class Dimmable:
    def set_level(self, level):
        raise NotImplementedError


class Device(Readable, Switchable, Dimmable):
    """The old base class: every device can do everything."""

    def __init__(self):
        self.lit = False

    def read(self):
        return 0

    def turn_on(self):
        self.lit = True

    def turn_off(self):
        self.lit = False

    def is_on(self):
        return self.lit

    def set_level(self, level):
        pass


class Thermometer(Device):
    def __init__(self, degrees):
        super().__init__()
        self.degrees = degrees

    def read(self):
        return self.degrees


class Plug(Device):
    pass


class DimLight(Device):
    level = 100

    def read(self):
        return self.level if self.lit else 0

    def set_level(self, level):
        self.lit = level > 0
        if level > 0:
            self.level = level


class SwitchPanel:
    def __init__(self):
        self.devices = []

    def attach(self, device):
        if not isinstance(device, Device):
            return 0
        self.devices.append(device)
        return len(self.devices)

    def press(self, button):
        if not 1 <= button <= len(self.devices):
            return "no-button"
        device = self.devices[button - 1]
        if device.is_on():
            device.turn_off()
            return "off"
        device.turn_on()
        return "on"

    def all_off(self):
        lit = 0
        for device in self.devices:
            if device.is_on():
                device.turn_off()
                lit += 1
        return lit


# ---- The program around your classes. ----
class Fan(Switchable):
    def __init__(self):
        self.spins, self.ons, self.offs = False, 0, 0

    def turn_on(self):
        self.spins = True
        self.ons += 1

    def turn_off(self):
        self.spins = False
        self.offs += 1

    def is_on(self):
        return self.spins


def main():
    panel, home = SwitchPanel(), {}
    makers = {"plug": Plug, "light": DimLight, "fan": Fan}
    needs = {"attach": Switchable, "on": Switchable, "off": Switchable, "state": Switchable, "dim": Dimmable, "read": Readable}
    roles = {"read": Readable, "switch": Switchable, "dim": Dimmable}
    for _ in range(int(input())):
        what, *rest = input().split()
        d = home.get(rest[0]) if rest else None
        if what == "thermo":
            home[rest[0]] = Thermometer(int(rest[1]))
        elif what in makers:
            home[rest[0]] = makers[what]()
        elif what == "press":
            print(panel.press(int(rest[0])))
        elif what == "alloff":
            print(panel.all_off())
        elif what == "roles":
            print(" ".join(r for r in roles if isinstance(d, roles[r])) or "-")
        elif what == "calls":
            print(d.ons, d.offs)
        elif not isinstance(d, needs[what]):
            print("cannot")
        elif what == "attach":
            print(panel.attach(d))
        elif what == "read":
            print(d.read())
        elif what == "state":
            print("on" if d.is_on() else "off")
        else:
            if what == "dim":
                d.set_level(int(rest[1]))
            elif what == "on":
                d.turn_on()
            else:
                d.turn_off()
            print("ok")


main()
