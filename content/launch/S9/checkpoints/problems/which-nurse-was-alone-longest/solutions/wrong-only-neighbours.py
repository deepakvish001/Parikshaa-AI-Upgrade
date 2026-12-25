import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    shifts = sorted((int(data[1 + 2 * i]), int(data[2 + 2 * i]), i + 1) for i in range(n))
    best, who = -1, 1
    for j, (s, e, i) in enumerate(shifts):
        left = shifts[j - 1][1] if j else 0
        right = shifts[j + 1][0] if j + 1 < n else e
        value = max(0, min(e, right) - max(s, left))
        if value > best or (value == best and i < who):
            best, who = value, i
    print(who, best)


main()
