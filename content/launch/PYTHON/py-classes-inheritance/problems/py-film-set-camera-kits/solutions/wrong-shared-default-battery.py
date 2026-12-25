import sys


class Battery:
    def __init__(self):
        self.level = 100

    def charge(self, x):
        self.level = min(100, self.level + x)


class Card:
    def __init__(self, size):
        self.size = size
        self.used = 0

    @property
    def free(self):
        return self.size - self.used


class Camera:
    def __init__(self, size, drain, battery=Battery()):
        self.drain = drain
        self.battery = battery
        self.card = Card(size)

    def shoot(self, m):
        need = m * self.drain
        if self.battery.level < need:
            return "low battery"
        if self.card.free < m:
            return "card full"
        self.battery.level -= need
        self.card.used += m
        return "ok"

    def charge(self, x):
        self.battery.charge(x)

    def format(self):
        self.card.used = 0

    def status(self):
        return (self.battery.level, self.card.free)


def main():
    data = sys.stdin.read().split("\n")
    n, q = map(int, data[0].split())
    cameras = [Camera(*map(int, data[1 + k].split())) for k in range(n)]
    for line in data[1 + n:1 + n + q]:
        parts = line.split()
        cam = cameras[int(parts[1]) - 1]
        if parts[0] == "shoot":
            print(cam.shoot(int(parts[2])))
        elif parts[0] == "charge":
            cam.charge(int(parts[2]))
        elif parts[0] == "format":
            cam.format()
        elif parts[0] == "swap":
            other = cameras[int(parts[2]) - 1]
            cam.battery, other.battery = other.battery, cam.battery
        else:
            print(*cam.status())
    for cam in cameras:
        print(*cam.status())


main()
