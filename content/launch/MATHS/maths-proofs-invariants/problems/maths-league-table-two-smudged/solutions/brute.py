import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    known = [int(x) for x in data[1:]]
    want = [2 * n, 2 * n] + known
    states = {(0,) * n}
    for i in range(n):
        for j in range(i + 1, n):
            fresh = set()
            for table in states:
                for a in (0, 1, 2):
                    row = list(table)
                    row[i] += a
                    row[j] += 2 - a
                    if row[i] <= want[i] and row[j] <= want[j]:
                        fresh.add(tuple(row))
            states = fresh
    found = [t[0] for t in states if list(t[2:]) == known]
    if found:
        print(min(found), max(found))
    else:
        print(-1)


main()
