import sys


def merge_routes(tm, nxt, a, b):
    # tm[i] is the time of packet i, nxt[i] the next packet on its route (0 = none).
    # Index len(nxt) - 1 is a spare slot: a dummy packet in front of the merged route.
    dummy = len(nxt) - 1
    tail = dummy
    while a != 0 and b != 0:
        if tm[a] <= tm[b]:
            # <= sends route A first on equal times.
            nxt[tail] = a
            tail = a
            a = nxt[a]  # viz: take-a
        else:
            nxt[tail] = b
            tail = b
            b = nxt[b]  # viz: take-b
    # One route is empty: hang the rest of the other one behind tail in one step.
    nxt[tail] = a if a != 0 else b  # viz: rest
    return nxt[dummy]


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a, b = int(data[1]), int(data[2])
    tm = [0] * (n + 2)
    nxt = [0] * (n + 2)
    for i in range(1, n + 1):
        tm[i] = int(data[2 + i])
        nxt[i] = int(data[2 + n + i])
    head = merge_routes(tm, nxt, a, b)
    out = []
    cur = head
    while cur != 0:
        out.append(cur)
        cur = nxt[cur]
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
