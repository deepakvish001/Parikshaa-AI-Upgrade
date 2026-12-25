import sys
from itertools import product


def main():
    sys.setrecursionlimit(10**6)
    n, g = map(int, sys.stdin.read().split())
    for w in range(n + 1):
        if 2 * n - 1 > 3 ** w:
            continue  # fewer results than needed
        rows = list(product((0, 1, -1), repeat=w))
        used = set()
        chosen = []
        total = [0] * w

        def go(start):
            left = n - len(chosen)
            if any(abs(t) > left + g for t in total):
                return False
            if left == 0:
                return all(any(r[c] for r in chosen) for c in range(w))
            for at in range(start, len(rows) - left + 1):
                r = rows[at]
                if r in used:
                    continue
                back = tuple(-x for x in r)
                used.add(r)
                used.add(back)
                chosen.append(r)
                for c in range(w):
                    total[c] += r[c]
                if go(at + 1):
                    return True
                for c in range(w):
                    total[c] -= r[c]
                chosen.pop()
                used.discard(r)
                used.discard(back)
            return False

        if go(0):
            print(w)
            for c in range(w):
                left = [i + 1 for i, r in enumerate(chosen) if r[c] == 1]
                right = [i + 1 for i, r in enumerate(chosen) if r[c] == -1]
                (left if total[c] < 0 else right).extend([0] * abs(total[c]))
                print(len(left))
                print(*left)
                print(*right)
            return
    print(-1)


main()
