class Engine:
    def start(self):
        raise NotImplementedError

    def stop(self):
        raise NotImplementedError

    def is_running(self):
        raise NotImplementedError

    def pull(self, km, gear):
        raise NotImplementedError


class PetrolEngine(Engine):
    def __init__(self, per_km):
        pass  # TODO

    def start(self):
        pass

    def stop(self):
        pass

    def is_running(self):
        return False

    def pull(self, km, gear):
        return 0


class Gearbox:
    def __init__(self, top):
        pass

    def gear(self):
        return 0

    def up(self):
        return False

    def down(self):
        return False

    def neutral(self):
        pass


class Car:
    def __init__(self, engine, top):
        pass

    def start(self):
        return False

    def stop(self):
        return False

    def shift_up(self):
        return False

    def shift_down(self):
        return False

    def drive(self, km):
        return 0

    def change_engine(self, engine):
        return False

    def is_running(self):
        return False

    def gear(self):
        return 0

    def fuel_used(self):
        return 0


# ---- The program around your classes. ----
class BatteryEngine(Engine):
    def __init__(self, km):
        self.full, self.left = km, 0

    def start(self):
        self.left = self.full

    def stop(self):
        self.left = 0

    def is_running(self):
        return self.left > 0

    def pull(self, km, gear):
        self.left -= km
        return km


class Watched(Engine):
    def __init__(self, engine):
        self.engine, self.calls = engine, [0, 0, 0]

    def start(self):
        self.calls[0] += 1
        self.engine.start()

    def stop(self):
        self.calls[1] += 1
        self.engine.stop()

    def is_running(self):
        return self.engine.is_running()

    def pull(self, km, gear):
        self.calls[2] += 1
        return self.engine.pull(km, gear)


def main():
    def engine(kind, n):
        return Watched(PetrolEngine(int(n)) if kind == "petrol" else BatteryEngine(int(n)))

    cars, engines = {}, {}
    for _ in range(int(input())):
        name, c, *a = input().split()
        if name == "car":
            engines[c] = engine(a[0], a[1])
            cars[c] = Car(engines[c], int(a[2]))
            continue
        car = cars[c]
        if name == "drive":
            print(car.drive(int(a[0])))
        elif name == "state":
            print("on" if car.is_running() else "off", car.gear(), car.fuel_used())
        elif name == "calls":
            print(*engines[c].calls)
        else:
            if name == "swap":
                other = engine(a[0], a[1])
                done = car.change_engine(other)
                if done:
                    engines[c] = other
            else:
                done = {"start": car.start, "stop": car.stop, "up": car.shift_up, "down": car.shift_down}[name]()
            print("yes" if done else "no")


main()
