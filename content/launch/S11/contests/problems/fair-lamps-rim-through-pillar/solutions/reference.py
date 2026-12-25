import sys


def chain(points, side):
    hull = []
    for x, y in points:
        while len(hull) > 1:
            ax, ay = hull[-2]
            bx, by = hull[-1]
            if side * ((bx - ax) * (y - ay) - (by - ay) * (x - ax)) < 0:
                break
            hull.pop()
        hull.append((x, y))
    return hull


def lamp_answers(kind, x, y):
    # Return a string with one '1' (lit) or '0' (dark) for every '?' event.
    n = len(kind)
    answers = []
    end = [n] * n
    for i in range(n):
        if kind[i] == "-":
            end[x[i] - 1] = i
    size = 1
    while size < n:
        size *= 2
    bucket = [[] for _ in range(2 * size)]
    for cx, cy, i in sorted((x[i], y[i], i) for i in range(n) if kind[i] == "+"):
        left, right = i + size, end[i] + size  # viz: lamp
        while left < right:
            if left & 1:
                bucket[left].append((cx, cy))
                left += 1
            if right & 1:
                right -= 1
                bucket[right].append((cx, cy))
            left >>= 1
            right >>= 1
    upper = [chain(b, 1) if b else b for b in bucket]
    lower = [chain(b, -1) if b else b for b in bucket]
    for i in range(n):
        if kind[i] != "?":
            continue
        px, py = x[i], y[i]
        need = px * px + py * py
        hulls = upper if py >= 0 else lower
        node = i + size
        lit = False
        while node and not lit:
            hull = hulls[node]
            node >>= 1
            if not hull:
                continue
            if py == 0:
                best = max(px * hull[0][0], px * hull[-1][0])
            else:
                lo, hi = 0, len(hull) - 1
                while lo < hi:
                    mid = (lo + hi) >> 1
                    ax, ay = hull[mid]
                    bx, by = hull[mid + 1]
                    if px * (bx - ax) + py * (by - ay) > 0:
                        lo = mid + 1
                    else:
                        hi = mid
                best = px * hull[lo][0] + py * hull[lo][1]
            lit = 2 * best >= need
        answers.append("1" if lit else "0")  # viz: ask
    return "".join(answers)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    kind, x, y = [], [], []
    at = 1
    for _ in range(n):
        kind.append(data[at])
        x.append(int(data[at + 1]))
        if data[at] == "-":
            y.append(0)
            at += 2
        else:
            y.append(int(data[at + 2]))
            at += 3
    for c in lamp_answers(kind, x, y):
        print("YES" if c == "1" else "NO")


main()
