from enum import Enum


class Day(Enum):
    MON = (0, 9, 20)
    TUE = (1, 9, 20)
    WED = (2, 9, 14)
    THU = (3, 9, 20)
    FRI = (4, 9, 21)
    SAT = (5, 10, 22)
    SUN = (6, 0, 0)

    def __init__(self, number, opens, closes):
        self._number, self._opens, self._closes = number, opens, closes

    def opens(self):
        return self._opens

    def closes(self):
        return self._closes

    def hours_open(self):
        return self._closes - self._opens

    def is_open_at(self, hour):
        return self._opens <= hour <= self._closes and self._closes > 0

    def next(self):
        return list(Day)[(self._number + 1) % len(Day)]


class Shop:
    def __init__(self):
        self._holidays = set()

    def holiday(self, day):
        self._holidays.add(day)

    def is_open(self, day, hour):
        return day not in self._holidays and day.is_open_at(hour)

    def hours_a_week(self):
        return sum(day.hours_open() for day in Day if day not in self._holidays)

    def wait_from(self, day, hour):
        for wait in range(8 * 24):
            if self.is_open(day, hour):
                return wait
            hour += 1
            if hour == 24:
                day, hour = day.next(), 0
        return -1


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
