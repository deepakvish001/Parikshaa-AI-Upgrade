import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    weight = [0]
    bell = [0]
    alive = []
    favourites = []

    def add():
        weight.append(next(data))
        bell.append(next(data))
        tag = len(weight) - 1
        alive.append(tag)
        if bell[tag]:
            favourites.append(tag)

    for _ in range(n):
        add()
    for _ in range(q):
        kind = next(data)
        if kind == 1:
            add()
        elif kind == 2:
            limit = next(data)
            stay = [t for t in alive if bell[t] or weight[t] >= limit]
            print(len(alive) - len(stay))
            alive = stay
        elif kind == 3:
            k, d = next(data), next(data)
            if k <= len(favourites):
                weight[favourites[k - 1]] += d
                print(weight[favourites[k - 1]])
            else:
                print(-1)
        elif alive:
            print(len(alive), alive[0], alive[-1])
        else:
            print(0, -1, -1)
    print(*alive) if alive else print("-")


main()
