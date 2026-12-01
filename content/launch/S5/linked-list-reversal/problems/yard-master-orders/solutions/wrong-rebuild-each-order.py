import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q, head = int(data[0]), int(data[1]), int(data[2])
    nxt = [0] * (n + 1)
    for i in range(1, n + 1):
        nxt[i] = int(data[2 + i])
    pos = 3 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        # SLOW: every order copies the WHOLE rake into a list, reverses the slice, and writes all n
        # links back. That is O(n) per order even when the stretch is two coaches: O(n * q) in all.
        order = []
        cur = head
        while cur != 0:
            order.append(cur)
            cur = nxt[cur]
        order[l - 1:r] = order[l - 1:r][::-1]
        for a, b in zip(order, order[1:]):
            nxt[a] = b
        nxt[order[-1]] = 0
        head = order[0]
    line = []
    cur = head
    while cur != 0:
        line.append(cur)
        cur = nxt[cur]
    sys.stdout.write(" ".join(map(str, line)) + "\n")


main()
