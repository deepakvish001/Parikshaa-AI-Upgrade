import sys


def main():
    data = sys.stdin.read().split()
    n, h, r, m = map(int, data[:4])
    nums = [int(x) for x in data[4:]]
    held = [(nums[2 * j], nums[2 * j + 1]) for j in range(h)]
    base = 2 * h
    want = [(nums[base + 2 * i], nums[base + 2 * i + 1]) for i in range(r)]
    base += 2 * r
    group = list(range(n + 1))
    days = [-1] * r

    def serve(day):
        for i, (branch, title) in enumerate(want):
            if days[i] == -1 and any(t == title and group[x] == group[branch] for x, t in held):
                days[i] = day

    serve(0)
    for day in range(1, m + 1):
        x, y = group[nums[base + 2 * day - 2]], group[nums[base + 2 * day - 1]]
        if x != y:
            for v in range(n + 1):
                if group[v] == y:
                    group[v] = x
            serve(day)
    print(*days)


main()
