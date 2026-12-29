class Thermostat:
    def __init__(self, low, high):
        pass  # TODO

    def read(self, degrees):
        return False

    def set_limits(self, low, high):
        return False

    def current(self):
        return 0

    def bad_readings(self):
        return 0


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
