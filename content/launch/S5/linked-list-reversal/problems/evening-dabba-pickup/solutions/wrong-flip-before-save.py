import sys


def reverse_route(nxt, head):
    prev = 0
    cur = head
    while cur != 0:
        nxt[cur] = prev
        prev = cur
        # BUG: reads nxt[cur] after it was overwritten, so cur goes back to the old prev (0 in the
        # first round) and the loop ends after one stop. The rest of the route is lost.
        cur = nxt[cur]
    return prev


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        pos += 2
        v = [0] + [int(x) for x in data[pos:pos + n]]
        pos += n
        nxt = [0] + [int(x) for x in data[pos:pos + n]]
        pos += n
        head = reverse_route(nxt, head)
        line = []
        cur = head
        while cur != 0:
            line.append(v[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
