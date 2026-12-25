import sys


def main():
    data = sys.stdin.read().split()
    n, t = int(data[0]), int(data[1])
    goal = [int(x) - 1 for x in data[2:2 + t]]
    cards = [[int(x) - 1 for x in data[2 + t + i * t:2 + t + (i + 1) * t]] for i in range(n)]
    found = []

    def walk(j, holes, used):
        if j == n:
            if holes == goal:
                found.append(used)
            return
        p = cards[j]
        back = [0] * t
        for h in range(t):
            back[p[h]] = h
        walk(j + 1, holes, used)
        walk(j + 1, [p[h] for h in holes], used + 1)
        walk(j + 1, [back[h] for h in holes], used + 1)

    walk(0, list(range(t)), 0)
    if not found:
        print(-1)
    else:
        print(min(found), found.count(min(found)))


main()
