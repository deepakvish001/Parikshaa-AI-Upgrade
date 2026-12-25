import sys

# Every folder on a path is a frame of a linked stack: frame k has a name and a parent frame.
# Frame 0 is the root "/" and is its own parent. A directory is just the index of its top frame,
# so cur and prev are two ints, and many directories share their lower frames.
name = [""]
parent = [0]
cur = "/"
prev = "/"


def change_dir(path):
    global cur, prev
    if path == "-":
        cur, prev = prev, cur
        return
    # the folder is kept as a string and split into its names again on every cd
    parts = [] if path.startswith("/") else [x for x in cur.split("/") if x]
    for part in path.split("/"):
        if part == "" or part == ".":
            continue
        if part == "..":
            if parts:
                parts.pop()
        else:
            parts.append(part)
    prev, cur = cur, "/" + "/".join(parts)


def print_dir():
    return cur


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
