class Thermometer:
    def read(self):
        raise NotImplementedError


class FahrenheitProbe:
    """The old device. It counts how often it is asked."""

    def __init__(self, shown):
        self.shown, self.asked = shown, 0

    def read_fahrenheit(self):
        self.asked += 1
        return self.shown


class ProbeAdapter(Thermometer):
    def __init__(self, probe):
        pass  # TODO

    def read(self):
        return 0


class HeatAlarm:
    def __init__(self, thermometer, limit):
        pass

    def too_hot(self):
        return False


# ---- The program around your classes. ----
class CelsiusMeter(Thermometer):
    def __init__(self, shown):
        self.shown, self.asked = shown, 0

    def read(self):
        self.asked += 1
        return self.shown


def main():
    device = thermometer = alarm = None
    for _ in range(int(input())):
        name, *rest = input().split()
        if name == "probe":
            device = FahrenheitProbe(int(rest[0]))
            thermometer = ProbeAdapter(device)
        elif name == "meter":
            device = thermometer = CelsiusMeter(int(rest[0]))
        elif name == "show":
            device.shown = int(rest[0])
        elif name == "watch":
            alarm = HeatAlarm(thermometer, int(rest[0]))
        elif name == "read":
            print(thermometer.read())
        elif name == "check":
            print("yes" if alarm.too_hot() else "no")
        else:
            print(device.asked)


main()
