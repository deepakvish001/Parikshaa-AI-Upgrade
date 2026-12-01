import sys

# Forgets that R can come when no coach is out: pit.pop() on an empty list raises IndexError.


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    prv = [i - 1 for i in range(n + 2)]
    nxt = [i + 1 for i in range(n + 2)]
    pit = []
    out = []
    pos = 2
    for _ in range(q):
        c = data[pos]
        pos += 1
        if c == b"D":
            x = int(data[pos])
            pos += 1
            a, b = prv[x], nxt[x]
            nxt[a] = b
            prv[b] = a
            pit.append(x)
        elif c == b"R":
            x = pit.pop()
            a, b = prv[x], nxt[x]
            nxt[a] = x
            prv[b] = x
        else:
            x = int(data[pos])
            pos += 1
            b = nxt[x]
            out.append(f"{prv[x]} {0 if b == n + 1 else b}")
    sys.stdout.write("\n".join(out) + "\n")


main()
