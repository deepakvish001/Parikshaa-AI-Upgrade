import sys


def plan_pile(n, k):
    # Return the first plan in dictionary order with total effort k, or "-1".
    if k < n or k > n * (n + 1) // 2:
        return "-1"
    plan = []
    height, left, need = 0, n, k
    lifts = []
    while left > 0:
        need = k - sum(lifts)
        if height + 1 + (left - 1) <= need:  # viz: step
            lifts.append(height + 1)
            height += 1
            need -= height
            left -= 1
            plan.append("L")
        else:
            height -= 1
            plan.append("U")
    plan.append("U" * height)
    return "".join(plan)


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(plan_pile(int(data[2 * i + 1]), int(data[2 * i + 2])))


main()
