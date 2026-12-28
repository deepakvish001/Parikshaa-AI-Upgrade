import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, D, V, K, S = (int(x) for x in data[at:at + 5])
        beta = float(data[at + 5])
        at += 6
        alpha = [float(x) for x in data[at:at + K]]
        at += K
        four = []
        for _ in range(4):
            four.append([int(x) for x in data[at:at + n]])
            at += n
        doc, word, z, pinned = four
        for _ in range(S):
            u = [float(x) for x in data[at:at + n]]
            at += n
            for i in range(n):
                if pinned[i]:
                    continue
                weights = []
                for k in range(K):
                    here = same = every = 0
                    for j in range(n):
                        if j != i and z[j] == k:
                            every += 1
                            here += doc[j] == doc[i]
                            same += word[j] == word[i]
                    weights.append((here + alpha[k]) * (same + beta) / (every + V * beta))
                r = u[i] * sum(weights)
                new, run = 0, weights[0]
                while run <= r and new < K - 1:
                    new += 1
                    run += weights[new]
                z[i] = new
        print(*z)
        for k in range(K):
            mine = [word[j] for j in range(n) if z[j] == k]
            print(" ".join("%.6f" % ((mine.count(w) + beta) / (len(mine) + V * beta)) for w in range(V)))


main()
