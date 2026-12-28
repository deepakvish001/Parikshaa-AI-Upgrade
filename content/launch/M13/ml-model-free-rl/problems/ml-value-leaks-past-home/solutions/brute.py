import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, n, passes = (int(x) for x in data[at:at + 4])
        alpha, gamma = float(data[at + 4]), float(data[at + 5])
        at += 6
        rows = [tuple(int(x) for x in data[at + 5 * i:at + 5 * i + 5]) for i in range(n)]
        at += 5 * n
        score = [[0.0] * A for _ in range(S)]
        for _ in range(passes):
            for s, a, r, z, flag in rows:
                if flag == 0:
                    still = gamma * sorted(score[z])[-1]
                elif flag == 1:
                    still = 0.0
                else:
                    still = gamma * sorted(score[z])[-1]
                score[s][a] = (1 - alpha) * score[s][a] + alpha * (r + still)
        for row in score:
            print(" ".join("%.6f" % x for x in row))


main()
