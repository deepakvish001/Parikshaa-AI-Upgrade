import sys

# Slow: finds each crease with the recursion, but counts the V creases by asking for
# every position 1, 2, ..., p one at a time. Correct, but p can be 2^60 - 1.
sys.setrecursionlimit(1000)


def letter_at(n, p):
    if n == 1:
        return "V"
    mid = 1 << (n - 1)
    if p < mid:
        return letter_at(n - 1, p)
    if p == mid:
        return "V"
    c = letter_at(n - 1, (1 << n) - p)
    return "M" if c == "V" else "V"


data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for i in range(q):
    n, p = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    cnt = 0
    for pos in range(1, p + 1):
        if letter_at(n, pos) == "V":
            cnt += 1
    out.append(f"{letter_at(n, p)} {cnt}")
print("\n".join(out))
