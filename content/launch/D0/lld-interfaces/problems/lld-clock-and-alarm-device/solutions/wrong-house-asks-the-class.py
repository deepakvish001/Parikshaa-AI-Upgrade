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


DAY = 1440


class WallClock(Clock):
    def __init__(self, start):
        self._now = start

    def now(self):
        return self._now

    def advance(self, minutes):
        self._now = (self._now + minutes) % DAY


class AlarmClock(Clock, Alarm):
    def __init__(self, start):
        self._now, self._wake, self._rings = start, None, 0

    def now(self):
        return self._now

    def advance(self, minutes):
        if self._wake is not None:
            first = (self._wake - self._now - 1 + DAY) % DAY + 1
            if minutes >= first:
                self._rings += 1 + (minutes - first) // DAY
        self._now = (self._now + minutes) % DAY

    def wake_at(self, minute):
        self._wake = minute

    def off(self):
        self._wake = None

    def take_rings(self):
        rings, self._rings = self._rings, 0
        return rings


class House:
    def __init__(self):
        self._clocks, self._alarms = [], []

    def add_clock(self, clock):
        self._clocks.append(clock)
        if isinstance(clock, Alarm) and clock not in self._alarms:
            self._alarms.append(clock)

    def add_alarm(self, alarm):
        self._alarms.append(alarm)

    def advance(self, minutes):
        for clock in self._clocks:
            clock.advance(minutes)

    def times(self):
        return [clock.now() for clock in self._clocks]

    def rings(self):
        return sum(alarm.take_rings() for alarm in self._alarms)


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
