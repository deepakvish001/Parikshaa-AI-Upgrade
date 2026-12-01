import sys


def insert_after(nxt, head, x, c):
    if x == 0:
        nxt[c] = head
        head = c  # BUG: only the function's copy of head moves; nothing is returned
    else:
        nxt[c] = nxt[x]
        nxt[x] = c


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    head = int(data[2])
    nxt = [0] * (n + q + 1)
    for i in range(1, n + 1):
        nxt[i] = int(data[2 + i])
    for k in range(1, q + 1):
        insert_after(nxt, head, int(data[2 + n + k]), n + k)
    out = []
    cur = head
    while cur != 0:
        out.append(cur)
        cur = nxt[cur]
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
