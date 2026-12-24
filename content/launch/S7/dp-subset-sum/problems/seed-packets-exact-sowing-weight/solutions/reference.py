import sys


def can_sow(n, t, w):
    # Return True if some packets weigh exactly t.
    can = [0] * (t + 1)
    can[0] = 1
    for x in w:
        for s in range(t, x - 1, -1):
            can[s] = can[s] or can[s - x]  # viz: add
    return can[t] == 1


def main():
    data = sys.stdin.read().split()
    n, t = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:]]
    print("yes" if can_sow(n, t, w) else "no")


main()
