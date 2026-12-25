import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    to = [0] + data[1:]
    best, who = 0, 0
    for s in range(1, n + 1):
        held = set()
        u = s
        while u not in held:
            held.add(u)
            u = to[u]
        if len(held) > best:
            best, who = len(held), s
    print(best, who)


main()
