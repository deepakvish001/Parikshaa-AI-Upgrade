class Thermostat:
    def __init__(self, low, high):
        self._low, self._high = low, high
        self._temperature = low
        self._bad = 0

    def _keep(self, degrees):
        self._temperature = degrees

    def read(self, degrees):
        self._keep(degrees)
        good = self._low <= degrees <= self._high
        if not good:
            self._bad += 1
        return good

    def set_limits(self, low, high):
        if low > high:
            return False
        self._low, self._high = low, high
        self._keep(self._temperature)
        return True

    def current(self):
        return max(self._low, min(self._high, self._temperature))

    def bad_readings(self):
        return self._bad


# ---- The program around your classes. ----
def main():
    rooms = {}
    for _ in range(int(input())):
        name, who, *rest = input().split()
        a = [int(x) for x in rest]
        if name == "room":
            rooms[who] = Thermostat(a[0], a[1])
        elif name == "read":
            print("yes" if rooms[who].read(a[0]) else "no")
        elif name == "limits":
            print("yes" if rooms[who].set_limits(a[0], a[1]) else "no")
        else:
            print(rooms[who].current() if name == "now" else rooms[who].bad_readings())


main()
