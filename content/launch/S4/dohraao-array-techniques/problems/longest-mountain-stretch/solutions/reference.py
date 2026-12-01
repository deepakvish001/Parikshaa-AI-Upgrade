import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:1 + n]]
    # up[i]: how many strict climbs end at i (h[i - up[i]] < ... < h[i]).
    up = [0] * n
    for i in range(1, n):
        if h[i] > h[i - 1]:
            up[i] = up[i - 1] + 1
    # down[i]: how many strict drops start at i (h[i] > ... > h[i + down[i]]).
    down = [0] * n
    for i in range(n - 2, -1, -1):
        if h[i] > h[i + 1]:
            down[i] = down[i + 1] + 1
    best = 0  # viz: ready
    for i in range(n):
        if up[i] > 0 and down[i] > 0:  # i is a peak: a climb before it and a drop after it
            length = up[i] + down[i] + 1  # viz: peak
            if length > best:
                best = length  # viz: better
    sys.stdout.write(f"{best}\n")


main()
