import sys


def main():
    data = sys.stdin.read().split()
    n, cap, q = int(data[0]), int(data[1]), int(data[2])
    w = [int(v) for v in data[3:3 + n]]
    at = 3 + n
    for _ in range(q):
        kind, a, b = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        if kind == 1:
            w[a - 1] = b
            continue
        trip, load, answer = 1, 0, -1
        for i in range(a - 1, n):
            if load + w[i] > cap:
                trip += 1
                load = 0
            load += w[i]
            if trip == b:
                answer = i + 1
                break
        print(answer)


main()
