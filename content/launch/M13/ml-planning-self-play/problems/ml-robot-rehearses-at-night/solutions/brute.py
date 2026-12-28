import sys


def rehearse(S, A, steps, picks, alpha, gamma, kappa):
    q = [[0.0] * A for _ in range(S)]

    def learn(s, a, reward, z):
        later = 0.0 if z == -1 else max(q[z])
        q[s][a] = (1 - alpha) * q[s][a] + alpha * (reward + gamma * later)

    for i in range(len(steps)):
        s, a, r, z = steps[i]
        learn(s, a, r, z)
        for u in picks[i]:
            seen = []
            for row in steps[:i + 1]:
                if (row[0], row[1]) not in seen:
                    seen.append((row[0], row[1]))
            pair = seen[int(u * len(seen))]
            j = i
            while (steps[j][0], steps[j][1]) != pair:
                j -= 1
            learn(pair[0], pair[1], steps[j][2] + kappa * (i - j) ** 0.5, steps[j][3])
    return q


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, n, K = [int(x) for x in data[at:at + 4]]
        alpha, gamma, kappa = [float(x) for x in data[at + 4:at + 7]]
        at += 7
        steps = []
        for _ in range(n):
            steps.append([int(x) for x in data[at:at + 4]])
            at += 4
        picks = []
        for _ in range(n):
            picks.append([float(x) for x in data[at:at + K]])
            at += K
        for row in rehearse(S, A, steps, picks, alpha, gamma, kappa):
            print(" ".join("%.6f" % x for x in row))


main()
