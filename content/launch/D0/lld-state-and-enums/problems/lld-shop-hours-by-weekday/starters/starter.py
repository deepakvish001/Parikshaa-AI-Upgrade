from enum import Enum


class Day(Enum):
    MON = 0
    TUE = 1
    WED = 2
    THU = 3
    FRI = 4
    SAT = 5
    SUN = 6

    def opens(self):
        return 0  # TODO

    def closes(self):
        return 0

    def hours_open(self):
        return 0

    def is_open_at(self, hour):
        return False

    def next(self):
        return self


class Shop:
    def holiday(self, day):
        pass

    def is_open(self, day, hour):
        return False

    def hours_a_week(self):
        return 0

    def wait_from(self, day, hour):
        return 0


# ---- The program around your classes. ----
def main():
    shops = {}
    for _ in range(int(input())):
        command, name, *rest = input().split()
        if command == "day":
            day = Day[name]
            print(day.opens(), day.closes(), day.hours_open(), day.next().name)
        elif command == "new":
            shops[name] = Shop()
        elif command == "holiday":
            shops[name].holiday(Day[rest[0]])
        elif command == "week":
            print(shops[name].hours_a_week())
        elif command == "open":
            print("yes" if shops[name].is_open(Day[rest[0]], int(rest[1])) else "no")
        else:
            print(shops[name].wait_from(Day[rest[0]], int(rest[1])))


main()
