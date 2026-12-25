import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, c = data[0], data[1:]
    P = 998244353
    memo = {}

    def moves(state):
        first, others = state
        total = first + sum(others)
        result = [((first - 1, others), first)]
        for v in set(others):
            rest = list(others)
            rest.remove(v)
            if v > 1:
                rest.append(v - 1)
            result.append(((first, tuple(sorted(rest))), v * others.count(v)))
        return total, result

    start = (c[0], tuple(sorted(c[1:])))
    stack = [start]
    while stack:
        state = stack[-1]
        if state in memo:
            stack.pop()
            continue
        total, steps = moves(state)
        waiting = [after for after, w in steps if after[0] and after not in memo]
        if waiting:
            stack.extend(waiting)
            continue
        value = [0] * m
        inverse = pow(total, P - 2, P)
        for after, w in steps:
            chance = w * inverse % P
            if not after[0]:
                k = m - 1 - len(state[1])
                value[k] = (value[k] + chance) % P
            else:
                for k, x in enumerate(memo[after]):
                    value[k] = (value[k] + chance * x) % P
        memo[state] = value
        stack.pop()
    print(*memo[start])


main()
