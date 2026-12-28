import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, K, gamma = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        end = data[at:at + S]
        at += S
        pi = [float(x) for x in data[at:at + S * A]]
        at += S * A
        P = [float(x) for x in data[at:at + S * A * S]]
        at += S * A * S
        R = [float(x) for x in data[at:at + S * A * K]]
        at += S * A * K
        answer = []
        for k in range(K):
            v = [0.0] * S
            steps, pay = [], []
            for s in range(S):
                steps.append([sum(pi[s * A + a] * P[(s * A + a) * S + e] for a in range(A)) for e in range(S)])
                pay.append(sum(pi[s * A + a] * R[(s * A + a) * K + k] for a in range(A)))
            for _ in range(100000):
                new = []
                for s in range(S):
                    if end[s] == "1":
                        new.append(0.0)
                    else:
                        new.append(pay[s] + gamma * sum(p * x for p, x in zip(steps[s], v)))
                change = max(abs(x - y) for x, y in zip(new, v))
                v = new
                if change < 1e-12:
                    break
            answer.append(v)
        for s in range(S):
            print(" ".join("%.6f" % answer[k][s] for k in range(K)))


main()
