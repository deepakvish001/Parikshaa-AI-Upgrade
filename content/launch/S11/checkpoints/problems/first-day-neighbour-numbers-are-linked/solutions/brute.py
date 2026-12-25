import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    tunnels = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    at = 3 + 2 * m
    answers = []
    for _ in range(q):
        l, r, k = data[at], data[at + 1], data[at + 2]
        at += 3
        group = list(range(n + 1))
        result = -1
        for day in range(m + 1):
            if day:
                a, b = tunnels[day - 1]
                old, new = group[a], group[b]
                group = [new if g == old else g for g in group]
            run, found = 0, False
            for x in range(l, r + 1):
                run = run + 1 if x > l and group[x] == group[x - 1] else 1
                if run >= k:
                    found = True
            if found:
                result = day
                break
        answers.append(result)
    print(*answers)


main()
