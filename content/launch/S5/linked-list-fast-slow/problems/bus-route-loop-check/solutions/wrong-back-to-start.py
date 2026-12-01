import sys


def has_loop(nxt, head):
    # BUG: assumes a loop must come back to the FIRST stop. It follows the route for n steps
    # and says YES only if it sees head again. A route that runs a few stops and then loops
    # among later stops never returns to head, so it answers NO.
    n = len(nxt) - 1
    cur = nxt[head]
    for _ in range(n):
        if cur == 0:
            return False
        if cur == head:
            return True
        cur = nxt[cur]
    return False


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        pos += 2
        nxt = [0] + [int(x) for x in data[pos:pos + n]]
        pos += n
        out.append("YES" if has_loop(nxt, head) else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
