import sys

# Every folder on a path is a frame of a linked stack: frame k has a name and a parent frame.
# Frame 0 is the root "/" and is its own parent. A directory is just the index of its top frame,
# so cur and prev are two ints, and many directories share their lower frames.
name = [""]
parent = [0]
cur = 0
prev = 0


def change_dir(path):
    global cur, prev
    if path == "-":
        cur, prev = prev, cur  # viz: back
        return
    if path == "/":
        cur = 0  # jump straight to the root
        return
    node = 0 if path.startswith("/") else cur
    for part in path.split("/"):
        if part == "" or part == ".":
            continue  # the empty part before a leading '/', or "stay here"
        if part == "..":
            node = parent[node]  # the root is its own parent, so ".." at the root stays there
        else:
            name.append(part)  # push a new frame on top of node
            parent.append(node)
            node = len(name) - 1
    prev, cur = cur, node  # viz: cd


def print_dir():
    parts = []
    node = cur
    while node != 0:
        parts.append(name[node])
        node = parent[node]
    path = "/" + "/".join(reversed(parts))
    return path  # viz: pwd


def main():
    data = sys.stdin.read().split("\n")
    q = int(data[0])
    out = []
    for i in range(1, q + 1):
        line = data[i]
        if line == "pwd":
            out.append(print_dir())
        else:
            change_dir(line[3:])
    sys.stdout.write("\n".join(out) + ("\n" if out else ""))


main()
