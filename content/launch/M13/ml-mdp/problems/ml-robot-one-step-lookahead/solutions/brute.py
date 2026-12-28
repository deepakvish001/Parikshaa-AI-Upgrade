import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, gamma = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        home = data[at:at + S]
        at += S
        V = [float(x) for x in data[at:at + S]]
        at += S
        shift = S * A * S
        for s in range(S):
            row = []
            for a in range(A):
                total = 0.0
                for e in range(S):
                    p = float(data[at + (s * A + a) * S + e])
                    r = float(data[at + shift + (s * A + a) * S + e])
                    total += p * r
                    if home[e] == "0":
                        total += p * gamma * V[e]
                row.append(0.0 if home[s] == "1" else total)
            print(" ".join("%.6f" % x for x in row))
        at += 2 * shift


main()
