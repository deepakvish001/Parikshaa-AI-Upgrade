import sys


def solvable(n, value, edges):
    basis = {}
    for a, b in edges:
        row = [0] * n
        row[a - 1] = 1
        row[b - 1] = 1
        for i in range(n):
            if not row[i]:
                continue
            if i not in basis:
                basis[i] = row
                break
            while row[i]:
                q = basis[i][i] // row[i]
                rest = [p - q * r for p, r in zip(basis[i], row)]
                basis[i], row = row, rest
    target = list(value)
    for i in range(n):
        if target[i]:
            if i not in basis or target[i] % basis[i][i]:
                return False
            q = target[i] // basis[i][i]
            target = [t - q * r for t, r in zip(target, basis[i])]
    return True


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    value = data[2: 2 + n]
    edges = [(data[2 + n + 2 * i], data[3 + n + 2 * i]) for i in range(m)]
    if solvable(n, value, edges):
        print(0)
        return
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            if solvable(n, value, edges + [(a, b)]):
                print(1)
                return
    print(-1)


main()
