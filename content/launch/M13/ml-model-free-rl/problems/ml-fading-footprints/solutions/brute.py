import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, n = int(data[at]), int(data[at + 1])
        alpha, gamma, lam = (float(x) for x in data[at + 2:at + 5])
        at += 5
        V = [0.0] * S
        e = [0.0] * S
        for _ in range(n):
            s, r, z = int(data[at]), int(data[at + 1]), int(data[at + 2])
            at += 3
            later = 0.0 if z == -1 else V[z]
            d = r + gamma * later - V[s]
            e[s] += 1
            for x in range(S):
                V[x] += alpha * d * e[x]
                e[x] = 0.0 if z == -1 else e[x] * gamma * lam
        print(" ".join("%.6f" % x for x in V))


main()
