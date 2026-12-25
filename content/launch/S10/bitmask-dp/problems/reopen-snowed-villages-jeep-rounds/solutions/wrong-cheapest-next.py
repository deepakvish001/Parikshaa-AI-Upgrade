import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    weight = data[2 : 2 + n]
    ends = data[2 + n :]
    near = [[] for _ in range(n)]
    for u, v in zip(ends[::2], ends[1::2]):
        near[u - 1].append(v - 1)
        near[v - 1].append(u - 1)
    opened, total = set(), 0

    def group(first):
        seen, stack, s = {first}, [first], 0
        while stack:
            at = stack.pop()
            s += weight[at]
            for to in near[at]:
                if to in opened and to not in seen:
                    seen.add(to)
                    stack.append(to)
        return s

    while len(opened) < n:
        cost, i = min((group(i), i) for i in range(n) if i not in opened)
        opened.add(i)
        total += cost
    print(total)


main()
