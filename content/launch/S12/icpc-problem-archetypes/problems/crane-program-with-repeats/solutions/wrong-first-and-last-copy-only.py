import sys
from bisect import bisect_left


def crane_program(program, times):
    # Return [minX, maxX, minY, maxY, x1, y1, x2, y2, ...].
    def turn(x, y, r):
        if r == 0:
            return x, y
        if r == 1:
            return y, -x
        if r == 2:
            return -x, -y
        return -y, x

    def join(a, b):
        n, dx, dy, r, lx, hx, ly, hy = a
        m, ex, ey, s, px, qx, py, qy = b
        sx, sy = turn(ex, ey, r)
        ax, ay = turn(px, py, r)
        bx, by = turn(qx, qy, r)
        return (n + m, dx + sx, dy + sy, (r + s) % 4,
                min(lx, dx + min(ax, bx)), max(hx, dx + max(ax, bx)),
                min(ly, dy + min(ay, by)), max(hy, dy + max(ay, by)))

    nothing = (0, 0, 0, 0, 0, 0, 0, 0)

    def repeat(body, k):
        n, dx, dy, r, lx, hx, ly, hy = body
        if r == 0:
            far_x, far_y = (k - 1) * dx, (k - 1) * dy
            return (k * n, k * dx, k * dy, 0, min(lx, lx + far_x), max(hx, hx + far_x),
                    min(ly, ly + far_y), max(hy, hy + far_y))
        period = 2 if r == 2 else 4
        whole = nothing
        rest = nothing
        for copy in range(min(k, period)):
            if copy == k % period:
                rest = whole
            whole = join(whole, body)
        if k < period:
            rest = whole
        at = nothing
        for copy in range((k - 1) % period):
            at = join(at, body)
        last = join((0, at[1], at[2], at[3], at[1], at[1], at[2], at[2]), body)
        box = (min(lx, last[4]), max(hx, last[5]), min(ly, last[6]), max(hy, last[7]))
        return (k * n, rest[1], rest[2], (k * r) % 4) + box

    atoms = {"F": (1, 0, 1, 0, 0, 0, 0, 1), "R": (0, 0, 0, 1, 0, 0, 0, 0), "L": (0, 0, 0, 3, 0, 0, 0, 0)}
    nodes = []
    stack = [(1, [], [nothing])]
    number = 0
    for ch in program:
        if ch.isdigit():
            number = number * 10 + int(ch)
            continue
        if ch == "(":
            stack.append((number, [], [nothing]))
            number = 0
            continue
        if ch == ")":
            k, kids, sums = stack.pop()
            nodes.append((kids, sums, [s[0] for s in sums]))
            child = len(nodes) - 1
            piece = repeat(sums[-1], k)
        else:
            child = -1
            piece = atoms[ch]
        stack[-1][1].append(child)
        stack[-1][2].append(join(stack[-1][2][-1], piece))  # viz: join
    _, kids, sums = stack[0]
    nodes.append((kids, sums, [s[0] for s in sums]))
    answer = list(sums[-1][4:])
    for t in times:
        x = y = h = 0
        kids, sums, drives = nodes[-1]
        while t > 0:
            i = bisect_left(drives, t) - 1
            before = sums[i]
            sx, sy = turn(before[1], before[2], h)
            x, y, h = x + sx, y + sy, (h + before[3]) % 4
            t -= before[0]
            child = kids[i]
            if child < 0:
                sx, sy = turn(0, 1, h)
                x, y = x + sx, y + sy
                break
            kids, sums, drives = nodes[child]
            body = sums[-1]
            full = (t - 1) // body[0]
            t -= full * body[0]
            if body[3] == 0:
                sx, sy = turn(body[1], body[2], h)
                x, y = x + full * sx, y + full * sy
            else:
                for _ in range(full % 4):
                    sx, sy = turn(body[1], body[2], h)
                    x, y, h = x + sx, y + sy, (h + body[3]) % 4
        answer.append(x)  # viz: answer
        answer.append(y)
    return answer


def main():
    data = sys.stdin.read().split()
    answer = crane_program(data[0], [int(v) for v in data[2:]])
    print(*answer[:4])
    for i in range(4, len(answer), 2):
        print(answer[i], answer[i + 1])


main()
