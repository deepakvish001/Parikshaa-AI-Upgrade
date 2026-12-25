import sys


def main():
    data = sys.stdin.read().split()
    h, w = int(data[0]), int(data[1])
    free = {(r, c) for r in range(h) for c in range(w) if data[2 + r][c] == "."}
    dark = [t for t in free if (t[0] + t[1]) % 2 == 0]
    light = [t for t in free if (t[0] + t[1]) % 2 == 1]

    def covered(gone):
        owner = {}

        def place(t, seen):
            r, c = t
            for s in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if s in free and s not in gone and s not in seen:
                    seen.add(s)
                    if s not in owner or place(owner[s], seen):
                        owner[s] = t
                        return True
            return False

        return all(place(t, set()) for t in dark if t not in gone)

    if len(dark) != len(light) or not covered(()):
        print(-1)
        return
    print(sum(1 for u in dark for v in light if covered((u, v))))


sys.setrecursionlimit(100000)
main()
