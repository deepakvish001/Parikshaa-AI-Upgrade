import sys


def singles(ch):
    if ch == "*":
        return 9
    return 0 if ch == "0" else 1


def doubles(first, second):
    if first == "*":
        if second == "*":
            return 15
        return 2 if second <= "6" else 1
    if first == "1":
        return 9 if second == "*" else 1
    if first == "0":
        return 1 if second != "*" and second != "0" else 0
    if first == "2":
        if second == "*":
            return 6
        return 1 if second <= "6" else 0
    return 0


def count_readings(note):
    before, last, previous = 0, 1, "0"
    for i, ch in enumerate(note):
        ways = (singles(ch) * last + doubles(previous, ch) * before) % 1000000007
        before, last, previous = last, ways, ch  # viz: char
    return last


def main():
    print(count_readings(sys.stdin.readline().strip()))


main()
