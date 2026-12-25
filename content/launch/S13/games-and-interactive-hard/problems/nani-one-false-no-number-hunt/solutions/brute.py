import sys
from functools import lru_cache


@lru_cache(None)
def plan(left, a, b):
    # a pair (x, y) that always works, or None
    if a + b <= 1:
        return (0, 0)
    if left == 0:
        return None
    for x in range(a + 1):
        for y in range(b + 1):
            if plan(left - 1, x, y) and plan(left - 1, a - x, b - y + x):
                return (x, y)
    return None


def main():
    n, q, secret, w = [int(v) for v in sys.stdin.read().split()]
    lies = {v: 0 for v in range(1, n + 1)}
    lied, asked = False, []
    while len(lies) > 1:
        a = sum(1 for v in lies if lies[v] == 0)
        x, y = plan(q - len(asked), a, len(lies) - a)
        numbers = [v for v in lies if lies[v] == 0][:x] + [v for v in lies if lies[v] == 1][:y]
        asked.append(numbers)
        yes = {v: lies[v] for v in lies if v in numbers}
        no = {v: lies[v] + (v in numbers) for v in lies if v not in numbers or lies[v] == 0}
        if secret > 0:
            answer = secret in numbers
            if answer and w > 0 and len(asked) >= w and not lied:
                answer, lied = False, True
        else:
            weight = w if w > 0 else q - len(asked) + 1
            value = [sum(weight if part[v] == 0 else 1 for v in part) for part in (yes, no)]
            answer = value[0] > value[1]
        lies = yes if answer else no
    print(*lies)
    print(len(asked))
    for numbers in asked:
        print(len(numbers), *numbers)


main()
