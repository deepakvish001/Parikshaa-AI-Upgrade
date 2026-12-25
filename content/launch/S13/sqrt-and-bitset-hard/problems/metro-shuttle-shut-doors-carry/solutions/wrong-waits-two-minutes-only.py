import sys


def door_minutes(d, T, kinds, stops):
    # kinds is a list of strings, a stop is (a, b, kind number from 1). Return the number of minutes.
    full = (1 << (T + 1)) - 1
    shut = []
    for doors in kinds:
        text = (doors * (T // len(doors) + 1))[:T + 1]
        shut.append(int(text[::-1].replace("O", "0").replace("X", "1"), 2))
    is_open = [full ^ mask for mask in shut]
    now = (1 << (d + 1)) - 1
    for a, b, k in stops:
        come = (now << a | now << b) & full
        wall = shut[k - 1]
        for _ in range(2):
            come = (come & ~wall | (come & wall) << 1) & full
        now = come & is_open[k - 1]
    return now.bit_count()


def main():
    data = sys.stdin.read().split()
    n, p, d, T = map(int, data[:4])
    kinds = data[4:4 + p]
    rest = list(map(int, data[4 + p:]))
    stops = list(zip(rest[::3], rest[1::3], rest[2::3]))
    print(door_minutes(d, T, kinds, stops))


main()
