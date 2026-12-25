import sys


def urn_report(c, s, add, ask):
    level = s
    spilled = 0
    missed = 0
    for i in range(len(add)):
        level += add[i]  # viz: pour
        if level > c:
            spilled += level - c
            level = c
        level -= ask[i]  # viz: ask
        if level < 0:
            missed -= level
            level = 0
    return spilled, missed


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    add = [int(x) for x in data[3:3 + n]]
    ask = [int(x) for x in data[3 + n:3 + 2 * n]]
    print(*urn_report(int(data[1]), int(data[2]), add, ask))


main()
