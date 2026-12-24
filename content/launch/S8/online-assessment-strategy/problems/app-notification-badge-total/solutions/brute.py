import sys


def main():
    data = sys.stdin.read().split()
    k, q = int(data[0]), int(data[1])
    unread = [0] * k
    muted = [False] * k
    for i in range(q):
        kind, a = data[2 + 2 * i], int(data[3 + 2 * i]) - 1
        if kind == "P":
            unread[a] += 1
        elif kind == "R":
            unread[a] = 0
        else:
            muted[a] = not muted[a]
        print(sum(u for u, m in zip(unread, muted) if not m))


main()
