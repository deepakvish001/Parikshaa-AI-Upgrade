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


class LiftDoor:
    def __init__(self, motor, timer, travel, hold):
        pass  # TODO: the door, and a class for each state

    def call(self):
        pass

    def close(self):
        pass

    def block(self):
        pass

    def clear(self):
        pass

    def reset(self):
        pass

    def time_up(self, number):
        pass

    def state(self):
        return ""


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
