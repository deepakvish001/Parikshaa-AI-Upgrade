import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    flat = "".join(data[2:])
    start, end = flat.index("S"), flat.index("T")
    parent = {end: None}
    queue = [end]
    for u in queue:
        i, j = divmod(u, c)
        for v, ok in ((u + c, i + 1 < r), (u - 1, j > 0), (u + 1, j + 1 < c), (u - c, i > 0)):
            if ok and v not in parent and flat[v] != "#":
                parent[v] = u
                queue.append(v)
    if start not in parent:
        print(-1)
        return
    name = {c: "D", -c: "U"}
    out = []
    at = start
    while at != end:
        step = parent[at] - at
        if c > 1 and step in name:
            out.append(name[step])
        elif step == 1:
            out.append("R")
        elif step == -1:
            out.append("L")
        else:
            out.append(name[step])
        at = parent[at]
    print("".join(out))


main()
