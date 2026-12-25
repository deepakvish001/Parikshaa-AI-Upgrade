import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    a, b, e, k = data[:4]
    tests = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(e)]
    sys.setrecursionlimit(20000)
    plan = [0] * e

    def place(i, hours, opened):
        if i == e:
            return True
        for h in range(1, min(hours, opened + 1) + 1):
            same = [j for j in range(i) if plan[j] == h]
            if len(same) >= k:
                continue
            if any(tests[j][0] == tests[i][0] or tests[j][1] == tests[i][1] for j in same):
                continue
            plan[i] = h
            if place(i + 1, hours, max(opened, h)):
                return True
        return False

    hours = 1
    while not place(0, hours, 0):
        hours += 1
    print(hours)
    print(*plan)


main()
