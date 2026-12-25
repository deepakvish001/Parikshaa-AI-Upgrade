import sys


def solve(n, p, ops):
    def tunnels(u, v):
        d = 0
        while u != v:
            if u > v:
                u = p[u]
            else:
                v = p[v]
            d += 1
        return d

    crews, wet, answers = {}, set(), []
    for op in ops:
        if op[0] == 1:
            crews[op[1]] = (op[2], op[3])
        elif op[0] == 2:
            del crews[op[1]]
        elif op[0] == 3:
            wet.add(op[1])
        else:
            wet.remove(op[1])
        best = -1
        for u, (a, r) in crews.items():
            for v in wet:
                d = tunnels(u, v)
                if d <= r and (best < 0 or a + d < best):
                    best = a + d
        answers.append(best)
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    need = (0, 4, 2, 2, 2)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, solve(n, p, ops))))


main()
