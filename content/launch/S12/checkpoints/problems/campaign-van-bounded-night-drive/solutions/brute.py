import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    days = [(d[1], d[2], 0, 0)] + [tuple(d[i:i + 4]) for i in range(3, len(d), 4)]
    step = max(max(abs(l), abs(h)) for _, _, l, h in days)
    left = min(day[0] for day in days) - n * step
    right = max(day[0] for day in days) + n * step
    size = right - left + 1
    a, w = days[0][0], days[0][1]
    loss = [w * abs(left + i - a) for i in range(size)]
    for a, w, l, h in days[1:]:
        new = []
        for i in range(size):
            options = loss[max(0, i - h):max(0, min(size, i - l + 1))]
            new.append(min(options, default=10**18) + w * abs(left + i - a))
        loss = new
    print(min(loss))


main()
