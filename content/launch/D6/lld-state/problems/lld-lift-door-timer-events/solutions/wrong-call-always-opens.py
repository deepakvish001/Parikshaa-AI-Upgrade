class Motor:
    def open(self):
        raise NotImplementedError

    def close(self):
        raise NotImplementedError

    def stop(self):
        raise NotImplementedError


class Timer:
    def after(self, seconds):
        raise NotImplementedError


class DoorState:
    """Ignores every event; a state overrides the ones it cares about."""

    name = ""

    def enter(self, door):
        pass

    def call(self, door):
        pass

    def close(self, door):
        pass

    def block(self, door):
        pass

    def clear(self, door):
        pass

    def reset(self, door):
        pass

    def time_up(self, door):
        pass


class Closed(DoorState):
    name = "closed"

    def enter(self, door):
        door.interrupted = 0

    def call(self, door):
        door.go(Opening())


class Opening(DoorState):
    name = "opening"

    def call(self, door):
        door.go(Opening())

    def enter(self, door):
        door.motor.open()
        door.wait_for(door.travel)

    def time_up(self, door):
        door.motor.stop()
        if door.interrupted >= 3:
            door.go(Alarm())
        else:
            door.stand_open()


class Open(DoorState):
    name = "open"

    def enter(self, door):
        door.wait_for(door.hold)

    def call(self, door):
        door.wait_for(door.hold)

    def close(self, door):
        door.go(Closing())

    def block(self, door):
        door.go(Held())

    def time_up(self, door):
        door.go(Closing())


class Held(DoorState):
    name = "held"

    def clear(self, door):
        door.go(Open())


class Closing(DoorState):
    name = "closing"

    def enter(self, door):
        door.motor.close()
        door.wait_for(door.travel)

    def call(self, door):
        door.go(Opening())

    def block(self, door):
        door.interrupted += 1
        door.go(Opening())

    def time_up(self, door):
        door.motor.stop()
        door.go(Closed())


class Alarm(DoorState):
    name = "alarm"

    def reset(self, door):
        door.interrupted = 0
        door.stand_open()


class LiftDoor:
    def __init__(self, motor, timer, travel, hold):
        self.motor, self.timer = motor, timer
        self.travel, self.hold = travel, hold
        self.blocked = False
        self.go(Closed())

    # For the states.
    def go(self, state):
        self.waited = None
        self.now = state
        state.enter(self)

    def wait_for(self, seconds):
        self.waited = self.timer.after(seconds)

    def stand_open(self):
        self.go(Held() if self.blocked else Open())

    # The events.
    def call(self):
        self.now.call(self)

    def close(self):
        self.now.close(self)

    def block(self):
        self.blocked = True
        self.now.block(self)

    def clear(self):
        self.blocked = False
        self.now.clear(self)

    def reset(self):
        self.now.reset(self)

    def time_up(self, number):
        if number == self.waited:
            self.now.time_up(self)

    def state(self):
        return self.now.name


# ---- The program around your classes. ----
class World:
    def __init__(self):
        self.time, self.number, self.timers, self.doors = 0, 0, [], {}

    def wait(self, seconds):
        end = self.time + seconds
        while self.timers and min(self.timers)[0] <= end:
            first = min(self.timers)
            self.timers.remove(first)
            self.time = first[0]
            self.doors[first[2]].time_up(first[1])
        self.time = end


class LoggedMotor(Motor):
    def __init__(self, world):
        self.world, self.log = world, []

    def open(self):
        self.log.append(f"open@{self.world.time}")

    def close(self):
        self.log.append(f"close@{self.world.time}")

    def stop(self):
        self.log.append(f"stop@{self.world.time}")


class WorldTimer(Timer):
    def __init__(self, world, who):
        self.world, self.who = world, who

    def after(self, seconds):
        self.world.number += 1
        self.world.timers.append((self.world.time + seconds, self.world.number, self.who))
        return self.world.number


def main():
    world, motors = World(), {}
    for _ in range(int(input())):
        name, who, *rest = input().split()
        if name == "door":
            motors[who] = LoggedMotor(world)
            world.doors[who] = LiftDoor(motors[who], WorldTimer(world, who), int(rest[0]), int(rest[1]))
        elif name == "wait":
            world.wait(int(who))
        elif name == "motor":
            print(" ".join(motors[who].log) or "-")
            motors[who].log = []
        else:
            door = world.doors[who]
            if name == "state":
                print(door.state())
            elif name == "call":
                door.call()
            elif name == "close":
                door.close()
            elif name == "block":
                door.block()
            elif name == "clear":
                door.clear()
            else:
                door.reset()


main()
