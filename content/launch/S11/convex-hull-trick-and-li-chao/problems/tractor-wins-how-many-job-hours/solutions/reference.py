import sys


def hours_won(n, hours, fee, rate):
    # fee and rate are lists for tractors 0..n-1. Return the list of counts.
    order = sorted(range(n), key=lambda i: (-rate[i], fee[i], i))
    stack, start = [], []
    for i in order:
        if stack and rate[stack[-1]] == rate[i]:
            continue
        first = 1
        while stack:
            j = stack[-1]
            first = -((fee[j] - fee[i]) // (rate[j] - rate[i]))  # viz: meet
            if first > start[-1]:
                break
            stack.pop()
            start.pop()
        if not stack:
            first = 1
        if first <= hours:
            stack.append(i)
            start.append(first)  # viz: keep
    won = [0] * n
    for k in range(len(stack)):
        end = start[k + 1] if k + 1 < len(stack) else hours + 1
        won[stack[k]] = end - start[k]
    return won


def main():
    data = sys.stdin.read().split()
    n, hours = int(data[0]), int(data[1])
    fee = [int(x) for x in data[2::2]]
    rate = [int(x) for x in data[3::2]]
    print(*hours_won(n, hours, fee, rate))


main()
