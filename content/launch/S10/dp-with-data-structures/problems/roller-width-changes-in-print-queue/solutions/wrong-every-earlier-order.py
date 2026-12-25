import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, up, down = data[0], data[1], data[2]
    h = data[3:3 + n]
    w = data[3 + n:]
    best = []
    for i in range(n):
        value = w[i]
        for j in range(i):
            if h[i] >= h[j]:
                move = (h[i] - h[j]) * up
            else:
                move = (h[j] - h[i]) * down
            value = max(value, best[j] - move + w[i])
        best.append(value)
    print(max(best))


main()
