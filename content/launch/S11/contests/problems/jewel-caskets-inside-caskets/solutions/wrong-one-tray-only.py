import sys


def caskets_on_shelf(n, c, box):
    # box[i] is a list of the three sides of casket i. Return how many caskets stay on the shelf.
    side = [sorted(b) for b in box]
    holders = [[j for j in range(n) if all(x < y for x, y in zip(side[i], side[j]))] for i in range(n)]
    inside = [[] for _ in range(n)]
    c = 1

    def place(i, seen):
        for j in holders[i]:
            if j in seen:
                continue
            seen.add(j)
            if len(inside[j]) < c:
                inside[j].append(i)
                return True
            for k in range(c):
                if place(inside[j][k], seen):
                    inside[j][k] = i
                    return True
        return False

    shelf = n  # viz: start
    for i in range(n):
        if place(i, set()):
            shelf -= 1  # viz: put
    return shelf


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c = data[0], data[1]
    box = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]
    print(caskets_on_shelf(n, c, box))


main()
