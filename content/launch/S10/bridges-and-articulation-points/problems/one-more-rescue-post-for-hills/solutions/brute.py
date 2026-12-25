import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    posts = [int(x) for x in data[3:3 + k]]
    rest = data[3 + k:]
    roads = [(int(rest[2 * i]), int(rest[2 * i + 1])) for i in range(m)]
    best = None
    for x in range(1, n + 1):
        exposed = set()
        for closed in range(m):
            seen = set(posts)
            seen.add(x)
            grew = True
            while grew:
                grew = False
                for i, (a, b) in enumerate(roads):
                    if i != closed and (a in seen) != (b in seen):
                        seen.add(a)
                        seen.add(b)
                        grew = True
            exposed.update(v for v in range(1, n + 1) if v not in seen)
        if best is None or len(exposed) < best[1]:
            best = (x, len(exposed))
    print(*best)


main()
