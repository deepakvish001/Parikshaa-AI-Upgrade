import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        shelves = {}
        for i in range(n):
            shelves.setdefault(int(data[at + i]), []).append(int(data[at + n + i]))
        at += 2 * n
        out = [str(len(shelves))]
        for name in sorted(shelves):
            kept = sorted(shelves[name])
            for _ in range(min(k, len(kept))):
                kept.pop()
            out.append(f"{name} {sum(kept)}")
        print(" ".join(out))


main()
