import sys

sys.setrecursionlimit(10000)


def merge_sort_by_marks(order, marks, tmp, lo, hi):
    # Sort order[lo..hi] (roll positions) by marks, highest first. Equal marks keep their input order.
    if lo >= hi:
        return
    mid = (lo + hi) // 2
    merge_sort_by_marks(order, marks, tmp, lo, mid)
    merge_sort_by_marks(order, marks, tmp, mid + 1, hi)
    i, j, w = lo, mid + 1, lo
    while i <= mid and j <= hi:
        # >= : on equal marks the LEFT student goes first. The left run came earlier in the input,
        # so equal students never swap. This one character makes the sort stable.
        if marks[order[i]] >= marks[order[j]]:
            tmp[w] = order[i]
            i += 1
        else:
            tmp[w] = order[j]
            j += 1
        w += 1
    while i <= mid:
        tmp[w] = order[i]
        i += 1
        w += 1
    while j <= hi:
        tmp[w] = order[j]
        j += 1
        w += 1
    order[lo:hi + 1] = tmp[lo:hi + 1]


def count_moved(order):
    # order[p] is the input position of the student who is now at position p.
    moved = 0
    for p in range(len(order)):
        # Mistake: counts only the students who moved UP (they came from a later input position).
        # Students pushed down are forgotten.
        if order[p] > p:
            moved += 1
    return moved


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    names = [data[1 + 2 * q] for q in range(n)]
    marks = [int(data[2 + 2 * q]) for q in range(n)]
    order = list(range(n))
    tmp = [0] * n
    merge_sort_by_marks(order, marks, tmp, 0, n - 1)
    out = [names[s] for s in order]
    out.append(str(count_moved(order)))
    sys.stdout.write("\n".join(out) + "\n")


main()
