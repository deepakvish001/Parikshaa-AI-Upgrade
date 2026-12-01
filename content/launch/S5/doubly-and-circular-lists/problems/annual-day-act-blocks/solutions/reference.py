import sys

# Acts 1..n are the nodes of a doubly linked list with two sentinels:
# node 0 is HEAD (before the first act) and node n + 1 is TAIL (after the last act).
# Because HEAD is node 0, "c = 0" (move to the front) needs no special case.
prv = []
nxt = []


def move_block(a, b, c):
    # Cut the block a..b out: link the act before a to the act after b.
    before = prv[a]
    after = nxt[b]
    nxt[before] = after
    prv[after] = before
    # Splice the block in right after c (c = 0 is HEAD, the front).
    rest = nxt[c]
    nxt[c] = a
    prv[a] = c
    nxt[b] = rest
    prv[rest] = b  # viz: move


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    tail = n + 1
    prv.extend(range(-1, n + 1))  # prv[k] = k - 1, prv[0] = -1
    nxt.extend(range(1, n + 3))   # nxt[k] = k + 1
    nxt[tail] = -1
    pos = 2
    for _ in range(m):
        move_block(int(data[pos]), int(data[pos + 1]), int(data[pos + 2]))
        pos += 3
    order = []
    k = nxt[0]
    while k != tail:
        order.append(k)
        k = nxt[k]
    sys.stdout.write(" ".join(map(str, order)) + "\n")


main()
