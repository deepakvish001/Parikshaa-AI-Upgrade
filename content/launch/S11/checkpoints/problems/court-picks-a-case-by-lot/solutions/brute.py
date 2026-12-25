import sys
from functools import lru_cache


def main():
    data = sys.stdin.read().split()
    need = tuple(int(x) for x in data[1:])

    @lru_cache(maxsize=None)
    def solve(state):
        out = [0.0] * len(state)
        live = [j for j, left in enumerate(state) if left]
        for j in live:
            after = state[:j] + (state[j] - 1,) + state[j + 1 :]
            rest = solve(after)
            for c in live:
                out[c] += (1 + rest[c]) / len(live)
        return out

    print(*("%.9f" % x for x in solve(need)))


main()
