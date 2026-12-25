import sys


def worst_rank(s, p, k, solved, pen, pending):
    # Return the worst rank possible when at most k pending deals are confirmed.
    needs = []
    for have, cost, add in zip(solved, pen, pending):
        x = max(0, s - have)
        if x > len(add):
            continue
        smallest = sorted(add)
        if have + x == s and cost + sum(smallest[:x]) >= p:
            x += 1
        if x <= len(add):
            needs.append(x)  # viz: need
    needs = needs
    rank = 1
    for x in needs:
        if x > k:
            break
        k -= x
        rank += 1  # viz: take
    return rank


def main():
    data = iter(map(int, sys.stdin.read().split()))
    m, s, p, k = next(data), next(data), next(data), next(data)
    solved, pen, pending = [], [], []
    for _ in range(m):
        solved.append(next(data))
        pen.append(next(data))
        c = next(data)
        pending.append([next(data) for _ in range(c)])
    print(worst_rank(s, p, k, solved, pen, pending))


main()
