import sys


def first_shelf(book, stars, n_books, m, k):
    mean = sum(stars) / len(stars)
    scores = []
    for b in range(n_books):
        mine = [s for x, s in zip(book, stars) if x == b]
        weight = len(mine) + m
        scores.append(round((sum(mine) + m * mean) / weight, 9) if weight else round(mean, 9))
    left = list(range(n_books))
    chosen = []
    for _ in range(k):
        best = left[0]
        for b in left:
            if scores[b] > scores[best]:
                best = b
        chosen.append(best)
        left.remove(best)
    return chosen, [scores[b] for b in chosen]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, n_books, m, k = data[at:at + 4]
        at += 4
        book, stars = data[at:at + n], data[at + n:at + 2 * n]
        at += 2 * n
        shelf, scores = first_shelf(book, stars, n_books, m, k)
        print(" ".join(map(str, shelf)))
        print(" ".join("%.9f" % s for s in scores))


main()
