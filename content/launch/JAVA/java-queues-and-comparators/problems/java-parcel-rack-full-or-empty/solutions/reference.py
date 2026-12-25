import sys


def main():
    data = sys.stdin.read().split()
    caps = [int(data[0]), int(data[1])]
    racks = [[], []]
    i = 3
    out = []
    for _ in range(int(data[2])):
        op = data[i]
        r = int(data[i + 1]) - 1
        i += 2
        a = racks[r]
        if op in ("add", "offer"):
            if len(a) < caps[r]:
                a.append(data[i])
                out.append("true")
            else:
                out.append("false" if op == "offer" else "IllegalStateException")
            i += 1
        elif not a:
            out.append("null" if op in ("poll", "peek") else "NoSuchElementException")
        elif op in ("poll", "remove"):
            out.append(a.pop(0))
        else:
            out.append(a[0])
    out.append(f"{len(racks[0])} {len(racks[1])}")
    print("\n".join(out))


main()
