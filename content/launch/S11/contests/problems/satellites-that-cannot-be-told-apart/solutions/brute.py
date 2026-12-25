import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    c = [0] + [int(x) for x in data[1:n + 1]]
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v = int(data[n + 1 + 2 * i]), int(data[n + 2 + 2 * i])
        near[u].append(v)
        near[v].append(u)

    def form(x, p):
        kids = sorted(form(y, x) for y in near[x] if y != p)
        return "(" + str(c[x]) + "".join(kids) + ")"

    forms = [form(s, 0) for s in range(1, n + 1)]
    print(*[forms.count(f) for f in forms])


main()
