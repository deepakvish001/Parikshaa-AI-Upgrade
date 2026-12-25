import sys
from functools import lru_cache
from itertools import combinations


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    k, q = data[0], data[1]

    @lru_cache(maxsize=None)
    def best(plan):
        if len(plan) == 1:
            return plan[0]
        answer = 10**9
        for many in range(2, min(k, len(plan)) + 1):
            for group in combinations(range(len(plan)), many):
                rest = [plan[i] for i in range(len(plan)) if i not in group]
                rest.append(max(plan[i] for i in group) + 1)
                answer = min(answer, best(tuple(sorted(rest))))
        return answer

    plan = []
    for i in range(q):
        kind, a = data[2 + 2 * i], data[3 + 2 * i]
        if kind == 1:
            plan.append(a)
        else:
            plan.remove(a)
        print(best(tuple(sorted(plan))))


main()
