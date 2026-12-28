import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, n = int(data[at]), int(data[at + 1])
        at += 2
        P = []
        for _ in range(V + 1):
            P.append([float(x) for x in data[at:at + V + 1]])
            at += V + 1
        bits, used, dead = [], 0, False
        for _ in range(n):
            m = int(data[at])
            chat = [int(x) for x in data[at + 1:at + 1 + m]] + [V]
            at += 1 + m
            here = V
            for w in chat:
                used += 1
                if P[here][w] == 0:
                    dead = True
                else:
                    bits.append(-math.log(P[here][w], 2))
                here = w
        if dead:
            print("inf inf")
        else:
            H = math.fsum(bits) / used
            print("%.6f %.6f" % (H + 0.0, 2 ** H))


main()
