import sys


def main():
    data = sys.stdin.read().split()
    h, w, k = int(data[0]), int(data[1]), int(data[2])
    floor = data[3:3 + h]
    free = [(r, c) for r in range(h) for c in range(w) if floor[r][c] == "."]
    have = set(free)
    links = {cell: [] for cell in free}

    def rings():
        seen = set()
        total = 0
        for cell in free:
            if cell in seen:
                continue
            total += 1
            stack = [cell]
            seen.add(cell)
            while stack:
                for other in links[stack.pop()]:
                    if other not in seen:
                        seen.add(other)
                        stack.append(other)
        return total

    def go(i):
        if i == len(free):
            return 1 if rings() == k else 0
        r, c = free[i]
        need = 2 - len(links[(r, c)])
        choices = [x for x in ((r, c + 1), (r + 1, c)) if x in have]
        ways = 0
        for chosen in itertools.combinations(choices, need):
            for x in chosen:
                links[(r, c)].append(x)
                links[x].append((r, c))
            ways += go(i + 1)
            for x in chosen:
                links[(r, c)].pop()
                links[x].pop()
        return ways

    print((go(0) if free else 0) % 998244353)


import itertools
sys.setrecursionlimit(10000)
main()
