import sys


def main():
    sys.setrecursionlimit(10**6)
    n, b = map(int, sys.stdin.read().split())
    beads = []
    seen = set()

    def go():
        if len(beads) == n:
            return True
        for w in range(b, b + 2 * n + 71):
            total, fresh = w, [w]
            for old in reversed(beads):
                total += old
                fresh.append(total)
            if any(t in seen for t in fresh):
                continue
            seen.update(fresh)
            beads.append(w)
            if go():
                return True
            beads.pop()
            seen.difference_update(fresh)
        return False

    go()
    print(*beads)


main()
