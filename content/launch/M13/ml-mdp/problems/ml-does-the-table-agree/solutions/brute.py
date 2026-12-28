import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A = int(data[at]), int(data[at + 1])
        gamma, tol = float(data[at + 2]), float(data[at + 3])
        at += 4
        plan = [int(x) for x in data[at:at + S]]
        at += S
        V = [float(x) for x in data[at:at + S]]
        at += S
        gaps = []
        for s in range(S):
            look = float(data[at + S * A * S + s * A + plan[s]])
            begin = at + (s * A + plan[s]) * S
            for e in range(S):
                look += gamma * float(data[begin + e]) * V[e]
            gaps.append(abs(look - V[s]))
        at += S * A * S + S * A
        worst = max(gaps)
        square = 0
        while gaps[square] < worst - 1e-9:
            square += 1
        print("%d %.6f %.6f %d" % (square, worst, worst / (1 - gamma), 1 if worst <= tol else 0))


main()
