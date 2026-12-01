import sys


def higher_kite_gaps(head, nxt, h):
    # nxt and h are 1-based lists (index 0 unused); nxt[k] == 0 means kite k is the last one.
    n = len(h) - 1
    # 1. Walk the string once and write down the kites in the order they are tied.
    kites = []
    k = head
    while k != 0:
        kites.append(k)
        k = nxt[k]
    # 2. Monotonic stack of positions still waiting for a higher kite; heights fall (not strictly)
    #    from bottom to top.
    gap = [0] * (n + 1)
    stack = []
    for pos in range(n):
        cur = h[kites[pos]]
        while stack and h[kites[stack[-1]]] < cur:
            low = stack.pop()
            gap[kites[low]] = pos - low  # viz: found
        stack.append(pos)  # viz: wait
    # Kites still on the stack never see a higher kite after them: their gap stays 0.
    return gap[1:]


def main():
    data = sys.stdin.buffer.read().split()
    n, head = int(data[0]), int(data[1])
    nxt = [0] + [int(v) for v in data[2:2 + n]]
    h = [0] + [int(v) for v in data[2 + n:2 + 2 * n]]
    print(" ".join(map(str, higher_kite_gaps(head, nxt, h))))


main()
