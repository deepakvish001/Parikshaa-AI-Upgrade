import sys


def bill(x, A, b):
    d = len(x)
    total = 0.0
    for i in range(d):
        total += b[i] * x[i]
        for j in range(d):
            total += A[i][j] * x[i] * x[j]
    return total


def main():
    data = sys.stdin.read().split()
    at = 1

    def row(count):
        nonlocal at
        at += count
        return [float(v) for v in data[at - count:at]]

    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        A = [row(d) for _ in range(d)]
        b = row(d)
        for _ in range(n):
            x = row(d)
            out = [bill(x, A, b)]
            for k in range(d):
                up, down = x[:], x[:]
                up[k] += 1
                down[k] -= 1
                out.append((bill(up, A, b) - bill(down, A, b)) / 2)
            print(" ".join("%.6f" % v for v in out))


main()
