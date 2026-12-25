import sys


def main():
    data = sys.stdin.read().split("\n")
    nxt, val = [0], [None]
    tail, length, out = 0, 0, []
    for row in data[1:int(data[0]) + 1]:
        p = row.split()
        if p[0] == "S":
            if not length:
                out.append("-1")
                continue
            first = nxt[0]
            out.append(val[first])
            nxt[0] = nxt[first]
            if tail == first:
                tail = 0
            length -= 1
            continue
        at = tail
        if p[0] == "U":
            at = 0
            for _ in range((length + 1) // 2):
                at = nxt[at]
        node = len(val)
        val.append(p[1])
        nxt.append(nxt[at])
        nxt[at] = node
        if at == tail:
            tail = node
        length += 1
    print(*out)


main()
