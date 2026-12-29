class Clock:
    def now(self):
        raise NotImplementedError

    def advance(self, minutes):
        raise NotImplementedError


class Alarm:
    def wake_at(self, minute):
        raise NotImplementedError

    def off(self):
        raise NotImplementedError

    def take_rings(self):
        raise NotImplementedError


class WallClock(Clock):
    def __init__(self, start):
        pass  # TODO

    def now(self):
        return 0

    def advance(self, minutes):
        pass


class AlarmClock(Clock, Alarm):
    def __init__(self, start):
        pass

    def now(self):
        return 0

    def advance(self, minutes):
        pass

    def wake_at(self, minute):
        pass

    def off(self):
        pass

    def take_rings(self):
        return 0


class House:
    def add_clock(self, clock):
        pass

    def add_alarm(self, alarm):
        pass

    def advance(self, minutes):
        pass

    def times(self):
        return []

    def rings(self):
        return 0


# ---- The program around your classes. ----
class SlowClock(Clock):
    def __init__(self, start):
        self.time = start

    def now(self):
        return self.time

    def advance(self, minutes):
        self.time = (self.time + minutes // 2) % 1440


class DoorBell(Alarm):
    def __init__(self):
        self.pressed = 0

    def wake_at(self, minute):
        pass

    def off(self):
        pass

    def take_rings(self):
        pressed, self.pressed = self.pressed, 0
        return pressed


def main():
    house, clocks, alarms = House(), {}, {}
    for _ in range(int(input())):
        word, *rest = input().split()
        name = rest[0] if rest else ""
        if word in ("wall", "slow"):
            clocks[name] = (WallClock if word == "wall" else SlowClock)(int(rest[1]))
            house.add_clock(clocks[name])
        elif word == "bell":
            alarms[name] = DoorBell()
            house.add_alarm(alarms[name])
        elif word == "alarm":
            clocks[name] = alarms[name] = AlarmClock(int(rest[1]))
            if rest[2] != "alarms":
                house.add_clock(clocks[name])
            if rest[2] != "clocks":
                house.add_alarm(alarms[name])
        elif word == "press":
            alarms[name].pressed += 1
        elif word == "wake":
            alarms[name].wake_at(int(rest[1]))
        elif word == "off":
            alarms[name].off()
        elif word == "move":
            clocks[name].advance(int(rest[1]))
        elif word == "now":
            print(clocks[name].now())
        elif word == "advance":
            house.advance(int(name))
        elif word == "times":
            print(" ".join(map(str, house.times())) or "-")
        else:
            print(house.rings())


main()
