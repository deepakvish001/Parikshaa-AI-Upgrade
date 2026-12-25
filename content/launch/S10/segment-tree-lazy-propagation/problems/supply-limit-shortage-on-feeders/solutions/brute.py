import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    need = [int(x) for x in data[2:n + 2]]
    cap = [10**8] * n
    at = n + 2
    for _ in range(q):
        kind, l, r = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        if kind == 1:
            v = int(data[at])
            at += 1
            for i in range(l - 1, r):
                cap[i] = v
        else:
            total = 0
            for i in range(l - 1, r):
                if need[i] > cap[i]:
                    total += need[i] - cap[i]
            print(total)


main()
