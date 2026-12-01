import sys

# Wrong: one counter per kind instead of a stack. A closer fails only when its own
# counter is 0. Counters do not remember WHICH opener came last, so "([)]" looks fine.
OPEN = "([{<"
CLOSE = ")]}>"
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    s = data[1 + q]
    cnt = [0, 0, 0, 0]
    best = 0
    for i, c in enumerate(s):
        if c in OPEN:
            cnt[OPEN.index(c)] += 1
        else:
            k = CLOSE.index(c)
            if cnt[k] == 0:
                break
            cnt[k] -= 1
            if sum(cnt) == 0:
                best = i + 1
    out.append(str(best))
print("\n".join(out))
