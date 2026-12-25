import sys


def solve(s):
    n = len(s)
    longest = max(1, n // 2 - 1)
    step = [(1, 0), (0, 1), (-1, 0), (0, -1)]
    heads = []
    d = 0
    for c in s:
        d = (d + (1 if c == 'L' else -1)) % 4
        heads.append(d)
    # the wall into corner 1 must turn into the first wall
    if heads[-1] != 0:
        return None
    corners = [(0, 0)]
    used = {(0, 0)}

    def walk(i, x, y):
        dx, dy = step[heads[i]]
        path = []
        for length in range(1, longest + 1):
            x += dx
            y += dy
            if (x, y) == (0, 0) and i == n - 1:
                return True
            if (x, y) in used:
                break
            used.add((x, y))
            path.append((x, y))
            if i < n - 1 and abs(x) + abs(y) <= (n - 1 - i) * longest:
                corners.append((x, y))
                if walk(i + 1, x, y):
                    return True
                corners.pop()
        for p in path:
            used.discard(p)
        return False

    return corners if walk(0, 0, 0) else None


def main():
    data = sys.stdin.read().split()
    for s in data[1:]:
        corners = solve(s)
        if corners is None:
            print(-1)
        else:
            for x, y in corners:
                print(x, y)


main()
