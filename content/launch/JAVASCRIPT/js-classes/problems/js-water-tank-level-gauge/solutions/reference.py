import sys


def main():
    d = sys.stdin.read().split()
    cap, q = int(d[0]), int(d[1])
    level = 0
    changes = 0
    for i in range(q):
        cmd, v = d[2 + 2 * i], int(d[3 + 2 * i])
        new = level
        if cmd == "set":
            new = v
        elif cmd == "pour":
            new = level + v
        elif cmd == "free":
            new = cap - v
        new = sorted([0, new, cap])[1]
        if new != level:
            changes += 1
        level = new
        print(level, cap - level, level * 100 // cap, changes)


main()
