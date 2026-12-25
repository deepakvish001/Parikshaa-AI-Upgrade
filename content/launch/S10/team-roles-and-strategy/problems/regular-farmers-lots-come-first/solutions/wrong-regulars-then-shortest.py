import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    d = data[1:n + 1]
    c = data[n + 1:2 * n + 1]
    r = data[2 * n + 1:]

    def fits(chosen):
        clock = 0
        for i in sorted(chosen, key=lambda i: c[i]):
            clock += d[i]
            if clock > c[i]:
                return False
        return True

    chosen = [i for i in range(n) if r[i] == 1]
    if not fits(chosen):
        print(-1)
        return
    order = sorted((i for i in range(n) if r[i] == 0), key=lambda i: (d[i], c[i]))
    if n <= 2000:
        for i in order:
            if fits(chosen + [i]):
                chosen.append(i)
    print(len(chosen))


main()
