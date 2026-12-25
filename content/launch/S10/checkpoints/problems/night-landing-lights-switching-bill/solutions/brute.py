import sys


def main():
    data = sys.stdin.read().split()
    d, w = int(data[1]), int(data[2])
    need = [False] * 1500
    for text in data[3:]:
        hour, minute = text.split(":")
        hour = int(hour)
        start = (hour - 18 if hour >= 18 else hour + 6) * 60 + int(minute)
        need[start:start + d] = [True] * d
    big = 10 ** 18
    on, off = big, 0
    for must in need:
        new_on = min(on, off + w) + 1
        new_off = big if must else min(on, off)
        on, off = new_on, new_off
    print(min(on, off))


main()
