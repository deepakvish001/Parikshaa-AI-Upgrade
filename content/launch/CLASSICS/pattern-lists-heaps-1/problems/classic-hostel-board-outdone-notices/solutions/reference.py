import sys


def drop_outdone(head, nxt, val):
    # nxt[i] is the node after node i, 0 means none. Return the first node that stays.
    head = reverse(head, nxt)
    keep = head
    best = val[head]
    cur = nxt[head]
    while cur:
        if val[cur] >= best:
            best = val[cur]
            keep = cur
        else:
            nxt[keep] = nxt[cur]
        cur = nxt[cur]  # viz: look
    return reverse(head, nxt)


def reverse(head, nxt):
    prev = 0
    while head:
        nxt[head], prev, head = prev, head, nxt[head]
    return prev


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val = [0] + [int(x) for x in data[1:n + 1]]
    nxt = [0] + list(range(2, n + 1)) + [0]
    at = drop_outdone(1, nxt, val)
    out = []
    while at and len(out) < n:
        out.append(val[at])
        at = nxt[at]
    print(*out)


main()
