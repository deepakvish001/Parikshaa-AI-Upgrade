import sys


def main():
    lines = sys.stdin.read().split("\n")
    c, q = map(int, lines[0].split())
    everyone = []
    for i in range(1, c + 1):
        everyone += lines[i].split()[1:]
    n = len(everyone)
    out = []
    for i in range(c + 1, c + q + 1):
        kind, k = lines[i].split()
        k = int(k)
        if kind == "F":
            row = everyone[:k]
            if k > n:
                row = row + ["END"]
        else:
            row = []
            for r in range(k):
                for at in (r, 2 * r, 2 * r + 1):
                    row.append(everyone[at] if at < n else "-")
        out.append(" ".join(row))
    out.append(f"{n} {sum(map(int, everyone))}")
    print("\n".join(out))


main()
