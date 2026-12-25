import sys


def main():
    data = sys.stdin.read().split()
    lines = [[], []]
    i = 1
    out = []
    for _ in range(int(data[0])):
        op = data[i]
        w = int(data[i + 1]) - 1
        i += 2
        a = lines[w]
        if op == "join":
            a.append(data[i])
            i += 1
        elif op == "serve":
            out.append(a.pop(0) if a else "-")
        elif op == "front":
            out.append(a[0] if a else "-")
        elif op == "skip":
            if a:
                x = a.pop(0)
                a.append(x)
                out.append(x)
            else:
                out.append("-")
        elif op == "close":
            out.append(str(len(a)))
            lines[1 - w].extend(a)
            a.clear()
        else:
            out.append(" ".join(a) if a else "-")
    if out:
        print("\n".join(out))


main()
