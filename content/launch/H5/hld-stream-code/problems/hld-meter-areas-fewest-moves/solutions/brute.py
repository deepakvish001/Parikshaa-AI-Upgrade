from itertools import product


def answer(old, workers):
    """The best (moves, counts) over all lists there are."""
    best = None
    for new in product(workers, repeat=len(old)):
        counts = sorted((new.count(w) for w in workers), reverse=True)
        if counts[0] - counts[-1] <= 1:
            moves = sum(a != b for a, b in zip(old, new))
            if best is None or moves < best[0]:
                best = (moves, counts)
    return best


for _ in range(int(input())):
    left, right = input().split(" | ")
    moves, counts = answer(right.split(), left.split())
    print("moves", moves, "counts", *counts)
