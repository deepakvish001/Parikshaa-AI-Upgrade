import sys

# Forgets that turning a card face down needs at least 1 point: when stuck it sells even at 0 points,
# going to -1. With energy 0 and cards 1 1 10 it sells 10 and buys both 1s: it prints 1, but with no
# energy and no points nothing can be done, so the answer is 0.
data = sys.stdin.read().split()
n, power = int(data[0]), int(data[1])
a = sorted(int(x) for x in data[2:2 + n])
lo, hi = 0, n - 1
score = best = 0
while lo <= hi:
    if power >= a[lo]:
        power -= a[lo]
        lo += 1
        score += 1
        best = max(best, score)
    elif lo < hi:
        power += a[hi]
        hi -= 1
        score -= 1
    else:
        break
print(best)
