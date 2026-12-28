import sys


def main():
    lines = iter(sys.stdin.read().split("\n"))
    for _ in range(int(next(lines))):
        S, n, alpha, gamma = next(lines).split()
        guess = {i: float(v) for i, v in enumerate(next(lines).split())}
        guess[-1] = 0.0
        sizes = []
        for _ in range(int(n)):
            s, r, z = (int(x) for x in next(lines).split())
            goal = r + float(gamma) * guess[z]
            sizes.append(abs(goal - guess[s]))
            guess[s] = (1 - float(alpha)) * guess[s] + float(alpha) * goal
        print(" ".join("%.6f" % guess[i] for i in range(int(S))))
        print("%.6f" % (sum(sizes) / len(sizes)))


main()
