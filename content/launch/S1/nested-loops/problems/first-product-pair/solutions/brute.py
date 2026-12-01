# One loop instead of 2: for each a, the only b that can work is t / a.
# Take the first a that divides t with a <= t / a <= n.
import sys

n, t = (int(x) for x in sys.stdin.read().split()[:2])
answer = "NONE"
for a in range(1, n + 1):
    if t % a == 0 and a <= t // a <= n:
        answer = f"{a} {t // a}"
        break
print(answer)
