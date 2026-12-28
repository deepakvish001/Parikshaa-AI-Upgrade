import sys


def square(a, b):
    return sum((x - y) ** 2 for x, y in zip(a, b))


def stand_in(note, books, s):
    built = []
    for j, book in enumerate(books):
        part = note[j * s:(j + 1) * s]
        built += min(book, key=lambda word: square(part, word))
    return built


def open_few(notes, books, queries, k):
    s = len(books[0][0])
    copies = [stand_in(note, books, s) for note in notes]
    answers = []
    for query in queries:
        plan = []
        for i, note in enumerate(notes):
            reach = square(query, copies[i]) ** 0.5
            gap = square(note, copies[i]) ** 0.5
            low = reach - gap if reach > gap else gap - reach
            plan.append((round(low, 9), i))
        plan.sort()
        p = k
        while True:
            seen = sorted((square(query, notes[i]), i) for _, i in plan[:p])
            if p == len(plan) or plan[p][0] > seen[k - 1][0] ** 0.5 + 1e-9:
                break
            p += 1
        answers.append((p, [(i, far) for far, i in seen[:k]]))
    return answers


def main():
    lines = iter(sys.stdin.read().strip().split("\n"))
    row = lambda: [int(x) for x in next(lines).split()]
    for _ in range(row()[0]):
        n, m, s, c, q, k = row()
        books = [[row() for _ in range(c)] for _ in range(m)]
        notes = [row() for _ in range(n)]
        queries = [row() for _ in range(q)]
        for opened, best in open_few(notes, books, queries, k):
            print(opened, *[x for pair in best for x in pair])


main()
