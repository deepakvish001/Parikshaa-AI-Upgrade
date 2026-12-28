import sys
import math


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, c = int(data[pos]), int(data[pos + 1])
        pos += 2
        clips = []
        for _ in range(n):
            clips.append([float(v) for v in data[pos:pos + c]])
            pos += c
        losses, hits = [], 0
        for i in range(n):
            truth = int(data[pos + i])
            z = clips[i]
            answer = 0
            for j in range(1, c):
                if z[j] > z[answer]:
                    answer = j
            total = 0.0
            for v in z:
                total += math.exp(v - z[answer])
            losses.append(math.log(total) + z[answer] - z[truth])
            if answer == truth:
                hits += 1
        pos += n
        print(" ".join("%.8f" % v for v in losses))
        print(hits)


main()
