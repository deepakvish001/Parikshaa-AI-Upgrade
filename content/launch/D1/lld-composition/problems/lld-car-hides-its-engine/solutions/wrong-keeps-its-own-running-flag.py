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
        self._per_km = per_km
        self._running = False

    def start(self):
        self._running = True

    def stop(self):
        self._running = False

    def is_running(self):
        return self._running

    def pull(self, km, gear):
        return km * self._per_km * (2 if gear == 1 else 1)


class Gearbox:
    def __init__(self, top):
        self._top, self._gear = top, 0

    def gear(self):
        return self._gear

    def up(self):
        if self._gear == self._top:
            return False
        self._gear += 1
        return True

    def down(self):
        if self._gear == 0:
            return False
        self._gear -= 1
        return True

    def neutral(self):
        self._gear = 0


class Car:
    def __init__(self, engine, top):
        self._engine, self._gearbox = engine, Gearbox(top)
        self._fuel = 0
        self._on = False

    def start(self):
        if self.is_running() or self.gear() != 0:
            return False
        self._engine.start()
        self._on = True
        return True

    def stop(self):
        if not self.is_running():
            return False
        self._engine.stop()
        self._gearbox.neutral()
        self._on = False
        return True

    def shift_up(self):
        return self.is_running() and self._gearbox.up()

    def shift_down(self):
        return self._gearbox.down()

    def drive(self, km):
        if not self.is_running() or self.gear() == 0:
            return 0
        used = self._engine.pull(km, self.gear())
        self._fuel += used
        return used

    def change_engine(self, engine):
        if self.is_running():
            return False
        self._engine = engine
        return True

    def is_running(self):
        return self._on

    def gear(self):
        return self._gearbox.gear()

    def fuel_used(self):
        return self._fuel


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
