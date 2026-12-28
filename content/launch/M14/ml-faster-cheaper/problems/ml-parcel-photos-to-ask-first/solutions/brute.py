import sys


def photos_to_ask(chances, places, b, d):
    waiting = []
    for i, row in enumerate(chances):
        first = max(row)
        others = list(row)
        others.remove(first)
        waiting.append((first - max(others), i))
    waiting.sort()
    taken = []
    for _, i in waiting:
        if len(taken) == b:
            break
        ok = True
        for j in taken:
            gap = 0
            for u, v in zip(places[i], places[j]):
                gap += (u - v) ** 2
            if gap < d * d:
                ok = False
        if ok:
            taken.append(i)
    first_walk = len(taken)
    for _, i in waiting:
        if len(taken) < b and i not in taken:
            taken.append(i)
    return taken, first_walk


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, c, k, b, d = data[at:at + 5]
        at += 5
        chances, places = [], []
        for _ in range(n):
            chances.append(data[at:at + c])
            places.append(data[at + c:at + c + k])
            at += c + k
        taken, first_walk = photos_to_ask(chances, places, b, d)
        print(first_walk, *taken)


main()
