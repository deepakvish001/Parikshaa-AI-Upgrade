import sys

# Plainly correct: try every way to split the jobs into pairs. Take the first job left, try it
# with every other job, and solve the rest the same way. (2n - 1) * (2n - 3) * ... ways: tiny n only.
data = sys.stdin.read().split()
n = int(data[0])
jobs = [int(x) for x in data[1:1 + 2 * n]]


def best_of(left):
    if not left:
        return 0
    first, rest = left[0], left[1:]
    answer = None
    for k in range(len(rest)):
        worst = max(first + rest[k], best_of(rest[:k] + rest[k + 1:]))
        if answer is None or worst < answer:
            answer = worst
    return answer


print(best_of(jobs))
