import sys
import itertools


def jump_cost(a_t, a_s, variances):
    step = a_t / a_s
    pull = a_s ** 0.5 * (1 - step) / (1 - a_t)
    var = (1 - a_s) * (1 - step) / (1 - a_t)
    total = 0.0
    for v in variances:
        # how much of the clean pixel stays unknown once x_t is seen
        cov = a_t ** 0.5 * v
        left = v - cov * cov / (a_t * v + 1 - a_t)
        total += pull * pull * left / (2 * var)
    return total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, D, K = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        share = [float(v) for v in data[at:at + T + 1]]
        at += T + 1
        variances = [float(v) for v in data[at:at + D]]
        at += D
        table = {(t, s): jump_cost(share[t], share[s], variances) for t in range(T + 1) for s in range(t)}
        best = None
        for middle in itertools.combinations(range(1, T), K - 1):
            plan = (T,) + middle[::-1] + (0,)
            cost = sum(table[jump] for jump in zip(plan, plan[1:]))
            if best is None or cost < best[0]:
                best = (cost, plan)
        print("%.9f" % best[0])
        print(*best[1])


main()
