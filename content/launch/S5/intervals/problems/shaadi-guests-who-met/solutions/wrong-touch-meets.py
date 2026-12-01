import sys
from bisect import bisect_left, bisect_right


# Wrong: counts only ends < a_i as "gone" and starts > b_i as "later", so a guest who
# leaves at the very minute another arrives is counted as meeting them.
def meetings(stays):
    n = len(stays)
    starts = sorted(a for a, b in stays)
    ends = sorted(b for a, b in stays)
    total, best_guest, best = 0, 0, -1
    for i in range(n):
        a, b = stays[i]
        gone = bisect_left(ends, a)
        later = n - bisect_right(starts, b)
        met = n - 1 - gone - later
        total += met
        if met > best:
            best, best_guest = met, i + 1
    return total // 2, best_guest, best


data = sys.stdin.read().split()
n = int(data[0])
stays = [(int(data[1 + 2 * k]), int(data[2 + 2 * k])) for k in range(n)]
p, w, c = meetings(stays)
print(p)
print(w, c)
