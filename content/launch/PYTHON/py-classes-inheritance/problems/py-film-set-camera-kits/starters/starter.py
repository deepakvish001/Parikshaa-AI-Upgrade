import sys


class Battery:
    def __init__(self):
        self.level = 100
    def charge(self, x):
        pass  # TODO


class Card:
    def __init__(self, size):
        self.size = size
        self.used = 0
    @property
    def free(self):
        return 0  # TODO


class Camera:
    def __init__(self, size, drain):
        self.battery = None  # TODO
        self.card = None  # TODO
    def shoot(self, m):
        return "ok"  # TODO
    def charge(self, x):
        pass  # TODO
    def format(self):
        pass  # TODO
    def status(self):
        return (0, 0)  # TODO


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
