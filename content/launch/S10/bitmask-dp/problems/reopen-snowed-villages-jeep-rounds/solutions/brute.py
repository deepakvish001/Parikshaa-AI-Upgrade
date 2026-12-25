import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    weight = data[2 : 2 + n]
    near = [[] for _ in range(n)]
    for i in range(m):
        u, v = data[2 + n + 2 * i] - 1, data[3 + n + 2 * i] - 1
        near[u].append(v)
        near[v].append(u)
    answer = None
    for order in itertools.permutations(range(n)):
        open_now, total = set(), 0
        for first in order:
            open_now.add(first)
            seen, stack = {first}, [first]
            while stack:
                at = stack.pop()
                total += weight[at]
                for to in near[at]:
                    if to in open_now and to not in seen:
                        seen.add(to)
                        stack.append(to)
        if answer is None or total < answer:
            answer = total
    print(answer)


import itertools

main()
