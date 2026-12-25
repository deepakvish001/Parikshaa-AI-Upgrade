import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    pairs = []
    for line in lines[1:n + 1]:
        name, count = line.split()
        pairs.append([name, int(count)])
    for line in lines[n + 1:n + q + 1]:
        p = line.split()
        if p[0] == "add":
            for pair in pairs:
                if pair[0] == p[1]:
                    pair[1] += int(p[2])
                    break
            else:
                pairs.append([p[1], int(p[2])])
        elif p[0] == "low":
            limit = int(p[1])
            gone = sorted(a for a, b in pairs if b < limit)
            pairs = [[a, b] for a, b in pairs if b >= limit]
            print(" ".join(gone) if gone else "-")
        else:
            size = int(p[1])
            parts = [(a, min(b, size)) for a, b in pairs]
            parts += [(a + "+", b - size) for a, b in pairs if b > size]
            total = {}
            for a, b in parts:
                total[a] = total.get(a, 0) + b
            pairs = [[a, b] for a, b in total.items()]
            print(len(pairs))
    for a, b in sorted(pairs):
        print(a, b)
    if not pairs:
        print("empty")


main()
