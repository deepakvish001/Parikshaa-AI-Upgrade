import sys


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n, r, d = map(int, lines[at].split())
        pairs = dict(line.split() for line in lines[at + 1:at + 1 + r])
        drops = lines[at + 1 + r].split()
        at += 2 + r
        head = [pairs.get(name, name) for name in lines[at].split(",")]
        keep = [c for c, name in enumerate(head) if name not in drops]
        print(",".join(head[c] for c in keep))
        for line in lines[at + 1:at + 1 + n]:
            row = line.split(",")
            print(" ".join(row[c] for c in keep))
        at += 1 + n


main()
