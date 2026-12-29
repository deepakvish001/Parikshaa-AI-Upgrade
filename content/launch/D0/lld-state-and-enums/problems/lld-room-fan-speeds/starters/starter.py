from enum import Enum


class Speed(Enum):
    OFF = 0
    LOW = 1
    MEDIUM = 2
    HIGH = 3


class Fan:
    def __init__(self):
        pass  # TODO

    def speed(self):
        return Speed.OFF

    def next(self):
        return False

    def previous(self):
        return False

    def off(self):
        return False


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
