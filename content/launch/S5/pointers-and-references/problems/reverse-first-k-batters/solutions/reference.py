import sys


def reverse_first_k(nxt, head, k):
    # nxt[i] is the batter after batter i in the order (0 = none). 1 <= k <= length of the order.
    prev = 0
    cur = head
    for _ in range(k):
        after = nxt[cur]  # save the rest before this arrow is turned around
        nxt[cur] = prev  # viz: turn
        prev = cur
        cur = after
    # prev is the old k-th batter, now first. The old first batter (head) is now k-th:
    # join it to cur, the first batter that was not reversed (0 if k is the whole order).
    nxt[head] = cur  # viz: join
    return prev


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k, head = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        head = reverse_first_k(nxt, head, k)
        line = []
        cur = head
        while cur != 0:
            line.append(cur)
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
