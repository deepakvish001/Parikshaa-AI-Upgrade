import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, T, V, pad = (int(x) for x in data[at:at + 4])
        at += 4
        letters = []
        for _ in range(B):
            letters.append([int(x) for x in data[at:at + T]])
            at += T
        terms = []
        for b in range(B):
            for place in range(T):
                scores = [float(x) for x in data[at:at + V]]
                at += V
                if place + 1 == T or letters[b][place + 1] == pad:
                    continue
                own = scores[letters[b][place + 1]]
                top = max(scores)
                total = math.fsum(math.exp(s - top) for s in scores)
                terms.append(top - own + math.log(total))
        loss = math.fsum(terms) / len(terms) if terms else 0.0
        print("%.6f %d" % (loss, len(terms)))


main()
