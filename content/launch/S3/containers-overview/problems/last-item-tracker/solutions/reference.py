import sys

out = []
items = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    for _ in range(q):
        op = data[pos]
        pos += 1
        if op == b"add":
            x = int(data[pos])
            pos += 1
            items.append(x)                                     # viz: add
        elif op == b"undo":
            if items:
                x = items.pop()                                 # viz: undo
        else:
            out.append(str(items[-1]) if items else "EMPTY")    # viz: last
    sys.stdout.write("\n".join(out) + "\n")


main()
