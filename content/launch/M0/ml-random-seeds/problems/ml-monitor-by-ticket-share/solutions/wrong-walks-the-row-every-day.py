import sys
import numpy as np


def pick_monitors(tickets, u):
    tickets, u = tickets.tolist(), u.tolist()
    total = sum(tickets)
    out = []
    for x in u:
        place = x * total
        end = 0
        for i, w in enumerate(tickets):
            end += w
            if place < end:
                out.append(i)
                break
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        tickets = np.array(data[at:at + n], dtype=np.int64)
        at += n
        u = np.array(data[at:at + m], dtype=np.float64)
        at += m
        print(" ".join("%d" % i for i in pick_monitors(tickets, u)))


main()
