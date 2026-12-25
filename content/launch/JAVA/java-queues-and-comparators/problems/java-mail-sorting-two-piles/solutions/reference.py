import sys


def main():
    data = sys.stdin.read().split()
    piles = [[], []]
    i = 1
    out = []
    for _ in range(int(data[0])):
        op = data[i]
        t = int(data[i + 1]) - 1
        i += 2
        a = piles[t]
        if op == "push":
            a.append(data[i])
            i += 1
        elif op == "pop":
            out.append(a.pop() if a else "-")
        elif op == "top":
            out.append(a[-1] if a else "-")
        elif op == "move":
            if a:
                x = a.pop()
                piles[1 - t].append(x)
                out.append(x)
            else:
                out.append("-")
        else:
            out.append(" ".join(a[::-1]) if a else "-")
    out.append(f"{len(piles[0])} {len(piles[1])}")
    print("\n".join(out))


main()
