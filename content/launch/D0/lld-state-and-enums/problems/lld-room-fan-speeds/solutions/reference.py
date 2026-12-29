from enum import Enum


class Speed(Enum):
    OFF = 0
    LOW = 1
    MEDIUM = 2
    HIGH = 3


class Fan:
    def __init__(self):
        self._speed = Speed.OFF

    def speed(self):
        return self._speed

    def next(self):
        if self._speed is Speed.HIGH:
            return False
        self._speed = Speed(self._speed.value + 1)
        return True

    def previous(self):
        if self._speed in (Speed.OFF, Speed.LOW):
            return False
        self._speed = Speed(self._speed.value - 1)
        return True

    def off(self):
        if self._speed is Speed.OFF:
            return False
        self._speed = Speed.OFF
        return True


# ---- The program around your class. ----
def main():
    fans = {}
    for _ in range(int(input())):
        command, word = input().split()
        if command == "new":
            fans[word] = Fan()
        elif command == "count":
            print(sum(fan.speed() is Speed[word] for fan in fans.values()))
        elif command == "speed":
            print(fans[word].speed().name)
        else:
            fan = fans[word]
            call = {"next": fan.next, "previous": fan.previous, "off": fan.off}[command]
            print("yes" if call() else "no")


main()
