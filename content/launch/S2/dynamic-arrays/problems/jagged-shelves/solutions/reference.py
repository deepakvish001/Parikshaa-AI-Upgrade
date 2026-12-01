import sys


def item_at(shelves, s, p):
    # The p-th item (from 1) of shelf s (from 1), or -1 when shelf s has fewer than p items.
    # Every shelf has its own length, so the check uses len(shelf), not n or a fixed width.
    shelf = shelves[s - 1]
    if p > len(shelf):
        return -1  # viz: out
    return shelf[p - 1]  # viz: found


def main():
    data = sys.stdin.buffer.read().split()
    pos = 0
    n = int(data[pos])
    pos += 1
    shelves = []
    for _ in range(n):
        k = int(data[pos])
        pos += 1
        shelf = []
        for j in range(k):
            shelf.append(int(data[pos + j]))
        pos += k
        shelves.append(shelf)  # viz: shelf
    q = int(data[pos])
    pos += 1
    out = []
    for _ in range(q):
        s, p = int(data[pos]), int(data[pos + 1])
        pos += 2
        ans = item_at(shelves, s, p)
        out.append("OUT" if ans == -1 else str(ans))
    sys.stdout.write("\n".join(out) + "\n")


main()
