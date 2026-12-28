import sys


def solve(kind, g, x, share):
    a, b = share ** 0.5, (1 - share) ** 0.5
    if kind == 0:
        noise = g
        clean = 0.0 if share < 1e-6 else (x - b * noise) / a
        return noise, clean, a * noise - b * clean
    if kind == 1:
        clean = g
        noise = 0.0 if 1 - share < 1e-6 else (x - a * clean) / b
        return noise, clean, a * noise - b * clean
    return b * x + a * g, a * x - b * g, g


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, D = int(data[at]), int(data[at + 1])
        at += 2
        for _ in range(N):
            kind, share = int(data[at]), float(data[at + 1])
            at += 2
            answers = [solve(kind, float(data[at + j]), float(data[at + D + j]), share) for j in range(D)]
            at += 2 * D
            for which in range(3):
                print(" ".join("%.6f" % one[which] for one in answers))


main()
