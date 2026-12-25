import sys


def best_pay(a):
    # Return the largest total pay under the run and rest rule.
    n = len(a)
    one = [0] * n
    two = [0] * n
    top_one = [0] * (n + 4)
    top_two = [0] * (n + 4)
    for i in range(n):
        one[i] = a[i] + max(top_one[i - 2 + 4] if i >= 2 else 0, top_two[i - 3 + 4] if i >= 3 else 0)  # viz: single
        if i >= 1:
            two[i] = a[i] + a[i - 1] + max(top_one[i - 3 + 4] if i >= 3 else 0, top_two[i - 4 + 4] if i >= 4 else 0)  # viz: double
        top_one[i + 4] = max(top_one[i + 3], one[i])
        top_two[i + 4] = max(top_two[i + 3], two[i])
    skip, take = 0, 0
    for pay in a:
        skip, take = max(skip, take), skip + pay
    return max(skip, take)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_pay(data[1:]))


main()
