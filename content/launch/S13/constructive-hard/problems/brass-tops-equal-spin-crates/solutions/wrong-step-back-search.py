import sys


def main():
    k, a, d = map(int, sys.stdin.read().split())
    sys.setrecursionlimit(10**6)
    tops = [a + d * i for i in range(2 * k * k)][::-1]
    weight = sum(tops) // k
    spin = sum(x * x for x in tops) // k
    crates = [[] for _ in range(k)]
    w = [0] * k
    s = [0] * k

    def place(at):
        if at == len(tops):
            return all(w[c] == weight and s[c] == spin for c in range(k))
        x = tops[at]
        for c in range(k):
            fresh = not crates[c]
            if len(crates[c]) < 2 * k and w[c] + x <= weight and s[c] + x * x <= spin:
                crates[c].append(x)
                w[c] += x
                s[c] += x * x
                if place(at + 1):
                    return True
                crates[c].pop()
                w[c] -= x
                s[c] -= x * x
            if fresh:
                break
        return False

    place(0)
    for crate in crates:
        print(*crate)


main()
