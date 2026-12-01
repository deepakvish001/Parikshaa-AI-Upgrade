import sys


def insert_after(nxt, head, x, c):
    # nxt[i] is the coach coupled behind coach i; 0 means "nothing behind".
    if x == 0:
        # Front: first hook c to the old first coach, only then move head.
        nxt[c] = head
        head = c  # viz: front
    else:
        # After coach x: c first takes over what was behind x, then x points to c.
        nxt[c] = nxt[x]
        nxt[x] = c  # viz: after
    return head


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    head = int(data[2])
    nxt = [0] * (n + q + 1)
    for i in range(1, n + 1):
        nxt[i] = int(data[2 + i])
    for k in range(1, q + 1):
        x = int(data[2 + n + k])
        c = n + k
        head = insert_after(nxt, head, x, c)
    out = []
    cur = head
    while cur != 0:
        out.append(cur)  # viz: walk
        cur = nxt[cur]
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
