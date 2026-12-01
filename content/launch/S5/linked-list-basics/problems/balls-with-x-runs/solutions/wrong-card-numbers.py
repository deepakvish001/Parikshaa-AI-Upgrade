import sys


# Wrong: walks the chain correctly but records the card number cur instead of
# the position along the chain. Card numbers are labels; the coach asked for ball numbers.
def find_all(run, nxt, head, x):
    found = []
    cur = head
    while cur != 0:
        if run[cur] == x:
            found.append(cur)
        cur = nxt[cur]
    return found


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    p = 1
    out = []
    for _ in range(t):
        n, head, x = int(data[p]), int(data[p + 1]), int(data[p + 2])
        p += 3
        run = [0] + [int(v) for v in data[p:p + n]]
        p += n
        nxt = [0] + [int(v) for v in data[p:p + n]]
        p += n
        found = find_all(run, nxt, head, x)
        out.append(" ".join(map(str, [len(found)] + found)))
    sys.stdout.write("\n".join(out) + "\n")


main()
