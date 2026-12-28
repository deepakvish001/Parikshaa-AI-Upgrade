import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, V, K, m = [int(x) for x in data[at:at + 4]]
        alpha = float(data[at + 4])
        at += 5
        size = [0] * K
        have = [[0] * V for _ in range(K)]
        for _ in range(n):
            c = int(data[at])
            size[c] += 1
            for w in range(V):
                if data[at + 1 + w] == "1":
                    have[c][w] += 1
            at += V + 1
        for _ in range(m):
            sms = data[at:at + V]
            at += V
            scores = []
            for c in range(K):
                s = math.log(size[c] / n)
                for w in range(V):
                    yes = have[c][w] + alpha
                    no = size[c] - have[c][w] + alpha
                    s += math.log((yes if sms[w] == "1" else no) / (yes + no))
                scores.append(s)
            top = max(scores)
            pick = 0
            while scores[pick] < top - 1e-9:
                pick += 1
            print(pick, " ".join("%.8f" % s for s in scores))


main()
