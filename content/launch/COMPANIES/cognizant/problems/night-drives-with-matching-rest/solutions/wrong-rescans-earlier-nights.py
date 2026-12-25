import sys


def best_pay(a):
    # Return the largest total pay under the run and rest rule.
    n = len(a)
    one = [0] * n
    two = [0] * n
    top_one = [0] * (n + 4)
    top_two = [0] * (n + 4)
    for i in range(n):
        one[i] = a[i] + max(max(one[:max(0, i - 1)], default=0), max(two[:max(0, i - 2)], default=0))  # viz: single
        if i >= 1:
            two[i] = a[i] + a[i - 1] + max(max(one[:max(0, i - 2)], default=0), max(two[:max(0, i - 3)], default=0))  # viz: double
        top_one[i + 4] = max(top_one[i + 3], one[i])
        top_two[i + 4] = max(top_two[i + 3], two[i])
    return max(top_one[n + 3], top_two[n + 3])


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_pay(data[1:]))


main()
