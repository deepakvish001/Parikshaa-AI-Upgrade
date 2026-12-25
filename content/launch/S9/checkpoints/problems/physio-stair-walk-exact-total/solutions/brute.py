import sys


def main():
    from functools import lru_cache
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        n, s = data[1 + 2 * i], data[2 + 2 * i]

        @lru_cache(maxsize=None)
        def walk(left, step, effort):
            if left == 0:
                return "" if step == 0 and effort == s else None
            if effort > s or step > left:
                return None
            for letter, move in (("D", -1), ("U", 1)):
                if step + move >= 0:
                    rest = walk(left - 1, step + move, effort + step + move)
                    if rest is not None:
                        return letter + rest
            return None

        answer = walk(n, 0, 0)
        print("NO" if answer is None else answer)


main()
