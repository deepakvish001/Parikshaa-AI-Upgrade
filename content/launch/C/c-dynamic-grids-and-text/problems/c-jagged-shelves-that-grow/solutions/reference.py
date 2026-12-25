import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    p = 1
    rack = []
    out = []
    for _ in range(q):
        cmd = data[p]
        p += 1
        if cmd == "new":
            rack.append([])
            continue
        i = int(data[p]) - 1
        p += 1
        x = None
        if cmd in ("put", "swap"):
            x = int(data[p])
            p += 1
        if i >= len(rack) or (cmd == "swap" and x > len(rack)):
            out.append("no shelf")
        elif cmd == "put":
            rack[i].append(x)
        elif cmd == "take":
            out.append(str(rack[i].pop() if rack[i] else -1))
        elif cmd == "remove":
            del rack[i]
        elif cmd == "swap":
            rack[i], rack[x - 1] = rack[x - 1], rack[i]
        else:
            out.append(f"{len(rack[i])} {sum(rack[i])}")
    out.append(f"rack {len(rack)}")
    for row in rack:
        out.append(" ".join(map(str, [len(row)] + row)))
    print("\n".join(out))


main()
