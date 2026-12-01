import sys


def copy_roster(n, head, val, nxt, bud):
    # The original cards are nodes 1..n (val[p], nxt[p], bud[p]; 0 = none).
    # Make a deep copy as nodes n+1..2n: the k-th card of the list (k = 0 for the head)
    # becomes node n + 1 + k. Every arrow of the copy must point into the copy.
    new_id = [0] * (n + 1)
    # Pass 1: walk the list once and give every card the id of its copy.
    # new_id works as the map "old node -> its copy" (0 stays 0: none maps to none).
    p = head
    k = 0
    while p != 0:
        copy = n + 1 + k
        new_id[p] = copy  # viz: make
        p = nxt[p]
        k += 1
    val.extend([0] * n)
    nxt.extend([0] * n)
    bud.extend([0] * n)
    # Pass 2: fill each copy with the value and the translated next and buddy arrows.
    p = head
    while p != 0:
        copy = new_id[p]
        val[copy] = val[p]
        nxt[copy] = new_id[nxt[p]]
        bud[copy] = new_id[bud[p]]  # viz: link
        p = nxt[p]


def main():
    data = sys.stdin.buffer.read().split()
    n, head = int(data[0]), int(data[1])
    val = [0] + [int(x) for x in data[2:2 + n]]
    nxt = [0] + [int(x) for x in data[2 + n:2 + 2 * n]]
    bud = [0] + [int(x) for x in data[2 + 2 * n:2 + 3 * n]]
    copy_roster(n, head, val, nxt, bud)
    q = int(data[2 + 3 * n])
    pos = 3 + 3 * n
    out = []
    for _ in range(q):
        op = data[pos]
        x = int(data[pos + 1])
        if op == b"val":
            out.append(val[x])
            pos += 2
        elif op == b"bud":
            out.append(bud[x])
            pos += 2
        elif op == b"nxt":
            out.append(nxt[x])
            pos += 2
        elif op == b"setval":
            val[x] = int(data[pos + 2])
            pos += 3
        else:
            bud[x] = int(data[pos + 2])
            pos += 3
    sys.stdout.write("\n".join(map(str, out)) + ("\n" if out else ""))


main()
