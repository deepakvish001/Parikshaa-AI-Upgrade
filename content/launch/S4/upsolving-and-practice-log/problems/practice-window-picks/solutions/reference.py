import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, r, k = int(data[0]), int(data[1]), int(data[2])
    lo, hi = r + 100, r + 200  # the practice band, both ends included
    picks = []
    for j in range(n):
        pid, rating, solved = int(data[3 + 3 * j]), int(data[4 + 3 * j]), int(data[5 + 3 * j])
        if solved == 0 and lo <= rating <= hi:
            picks.append((rating, pid))  # viz: keep
    # Sort ALL candidates by (rating, id) first; only then take the first k.
    picks.sort()  # viz: sorted
    out = []
    for rating, pid in picks[:k]:
        out.append(f"{pid} {rating}")  # viz: print
    if not out:
        out.append("none")
    sys.stdout.write("\n".join(out) + "\n")


main()
