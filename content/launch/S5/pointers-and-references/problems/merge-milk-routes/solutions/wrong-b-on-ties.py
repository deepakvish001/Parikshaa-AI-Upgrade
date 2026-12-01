import sys


def merge_routes(tm, nxt, a, b):
    dummy = len(nxt) - 1
    tail = dummy
    while a != 0 and b != 0:
        if tm[a] < tm[b]:  # BUG: < sends route B first when the times are equal
            nxt[tail] = a
            tail = a
            a = nxt[a]
        else:
            nxt[tail] = b
            tail = b
            b = nxt[b]
    nxt[tail] = a if a != 0 else b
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
