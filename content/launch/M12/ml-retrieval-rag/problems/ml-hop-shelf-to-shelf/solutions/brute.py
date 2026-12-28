import sys


def hop_search(notes, floors, start, queries, k, ef):
    answers = []
    for query in queries:
        measured = {}

        def key(i):
            if i not in measured:
                measured[i] = sum((x - y) ** 2 for x, y in zip(notes[i], query))
            return (measured[i], i)

        here = start
        key(here)
        for links in floors[:-1]:
            moved = True
            while moved:
                moved = False
                around = sorted(links[here], key=key)
                if around and key(around[0]) < key(here):
                    here = around[0]
                    moved = True
        kept, opened = [here], []
        while True:
            closed = [i for i in kept if i not in opened]
            if not closed:
                break
            opened.append(closed[0])
            kept = sorted(set(kept) | set(floors[-1][closed[0]]), key=key)[:ef]
        answers.append((len(measured), kept[:k]))
    return answers


def main():
    lines = iter(sys.stdin.read().strip().split("\n"))
    row = lambda: [int(x) for x in next(lines).split()]
    for _ in range(row()[0]):
        n, d, h, q, k, ef, start = row()
        notes = [row() for _ in range(n)]
        floors = []
        for _ in range(h):
            r = row()
            links = [[] for _ in range(n)]
            for a, b in zip(r[1::2], r[2::2]):
                links[a].append(b)
                links[b].append(a)
            floors.append(links)
        queries = [row() for _ in range(q)]
        for bill, ids in hop_search(notes, floors, start, queries, k, ef):
            print(bill, *ids)


main()
