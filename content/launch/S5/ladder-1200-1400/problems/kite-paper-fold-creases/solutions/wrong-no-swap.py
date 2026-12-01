import sys

# Wrong: treats the right half as the left half read backwards, but forgets that every
# crease is also SWAPPED (V <-> M). So the letters and the counts on the right are wrong.
sys.setrecursionlimit(1000)


def crease(n, p):
    if n == 1:
        return "V", 1
    mid = 1 << (n - 1)
    if p < mid:
        return crease(n - 1, p)
    if p == mid:
        return "V", (1 << (n - 2)) + 1
    q = (1 << n) - p
    c, sub = crease(n - 1, q)
    pre = sub - (1 if c == "V" else 0)
    r = p - mid
    total_left = 1 << (n - 2)
    # V count of the mirrored part without the swap: V in the left half from q to the end.
    return c, total_left + 1 + (total_left - pre)


data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for i in range(q):
    letter, cnt = crease(int(data[1 + 2 * i]), int(data[2 + 2 * i]))
    out.append(f"{letter} {cnt}")
print("\n".join(out))
