import sys


def main():
    d = sys.stdin.read().split()
    delays, grace, lows, used = [], 0, [], []
    p = 1
    for _ in range(int(d[0])):
        op, v = d[p], int(d[p + 1])
        p += 2
        if op == "add":
            delays.append(v)
        elif op == "grace":
            grace = v
        elif op == "make":
            lows.append(v)
            used.append(False)
        elif used[v - 1]:
            print("used")
        else:
            used[v - 1] = True
            got = [x for x in delays if x >= lows[v - 1] + grace]
            print(len(got), sum(got), got[0] if got else -1)


main()
