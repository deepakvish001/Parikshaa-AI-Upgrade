import sys


def first_repeat(nxt, s):
    # nxt[i] is the desk that desk i sends you to; 0 means desk i stamps the form.
    n = len(nxt) - 1
    seen = [False] * (n + 1)
    cur = s
    while cur != 0:
        if seen[cur]:
            return cur  # viz: repeat
        seen[cur] = True  # viz: visit
        cur = nxt[cur]
    return -1  # viz: stamp


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, s = int(data[pos]), int(data[pos + 1])
        pos += 2
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        out.append(str(first_repeat(nxt, s)))
    sys.stdout.write("\n".join(out) + "\n")


main()
