import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, q = data[0], data[1]
    code = data[2:]
    far = 1 << 31
    best = {t: far for t in range(1, p + q)}
    total = 0
    new = 0
    while best:
        for t in best:
            if (t < p) != (new < p):
                cost = code[t] ^ code[new]
                if cost < best[t]:
                    best[t] = cost
        new = min(best, key=best.get)
        total += best.pop(new)
    print(total)


main()
