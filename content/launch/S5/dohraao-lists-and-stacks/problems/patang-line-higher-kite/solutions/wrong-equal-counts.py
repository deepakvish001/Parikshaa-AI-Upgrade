import sys

# Mistake: pops with <= instead of <, so a kite flying at the SAME height counts as "higher".


def higher_kite_gaps(head, nxt, h):
    n = len(h) - 1
    kites = []
    k = head
    while k != 0:
        kites.append(k)
        k = nxt[k]
    gap = [0] * (n + 1)
    stack = []
    for pos in range(n):
        cur = h[kites[pos]]
        while stack and h[kites[stack[-1]]] <= cur:
            low = stack.pop()
            gap[kites[low]] = pos - low
        stack.append(pos)
    return gap[1:]


data = sys.stdin.buffer.read().split()
n, head = int(data[0]), int(data[1])
nxt = [0] + [int(v) for v in data[2:2 + n]]
h = [0] + [int(v) for v in data[2 + n:2 + 2 * n]]
print(" ".join(map(str, higher_kite_gaps(head, nxt, h))))
