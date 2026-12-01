import sys


def first_repeat(nxt, s):
    n = len(nxt) - 1
    seen = [False] * (n + 1)
    cur = s
    while cur != 0:
        seen[cur] = True
        if nxt[cur] != 0 and seen[nxt[cur]]:
            return cur  # BUG: this is the last new desk, the one that points back, not the repeated desk
        cur = nxt[cur]
    return -1


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, s = int(data[pos]), int(data[pos + 1])
        pos += 2
        nxt = [0] + [int(x) for x in data[pos:pos + n]]
        pos += n
        out.append(str(first_repeat(nxt, s)))
    sys.stdout.write("\n".join(out) + "\n")


main()
