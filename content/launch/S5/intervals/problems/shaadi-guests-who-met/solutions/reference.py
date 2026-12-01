import sys
from bisect import bisect_left, bisect_right


def meetings(stays):
    # Guest j does NOT meet guest i only if j left by the time i came (b_j <= a_i)
    # or j came when i had already left (a_j >= b_i). Touching is not meeting.
    # So met[i] = (n - 1) - (ends <= a_i) - (starts >= b_i), counted in sorted lists.
    n = len(stays)
    starts = sorted(a for a, b in stays)
    ends = sorted(b for a, b in stays)
    total = 0
    best_guest, best = 0, -1
    for i in range(n):
        a, b = stays[i]
        gone = bisect_right(ends, a)
        later = n - bisect_left(starts, b)
        met = n - 1 - gone - later  # viz: guest
        total += met
        if met > best:
            best, best_guest = met, i + 1  # viz: best
    # every pair was counted once from each side
    return total // 2, best_guest, best


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    stays = [(int(data[1 + 2 * k]), int(data[2 + 2 * k])) for k in range(n)]
    pairs, who, cnt = meetings(stays)
    sys.stdout.write(f"{pairs}\n{who} {cnt}\n")


main()
