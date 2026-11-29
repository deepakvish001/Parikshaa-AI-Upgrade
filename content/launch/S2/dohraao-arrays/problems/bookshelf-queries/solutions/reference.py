import sys


def main():
    data = sys.stdin.buffer.read().split()
    s, q = int(data[0]), int(data[1])
    # One growing list per shelf. Shelf i lives in shelves[i]; box 0 is never used.
    shelves = [[] for _ in range(s + 1)]
    out = []
    pos = 2
    for _ in range(q):
        kind = data[pos].decode()
        i = int(data[pos + 1])
        pos += 2
        if kind == "add":
            x = int(data[pos])
            pos += 1
            shelves[i].append(x)  # viz: add
        elif kind == "take":
            if shelves[i]:
                out.append(str(shelves[i].pop()))  # viz: take
            else:
                out.append("EMPTY")  # viz: empty
        else:
            out.append(str(len(shelves[i])))  # viz: count
    sys.stdout.write("\n".join(out) + "\n")


main()
