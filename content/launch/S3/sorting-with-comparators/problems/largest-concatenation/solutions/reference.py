import sys
from functools import cmp_to_key


def before(a, b):
    # a goes first exactly when a + b is the bigger string. Both have the same length,
    # so the bigger string is the bigger number.
    ab, ba = a + b, b + a
    return -1 if ab > ba else (1 if ab < ba else 0)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = []
    for i in range(n):
        s = data[1 + i]
        nums.append(s)   # viz: read
    nums.sort(key=cmp_to_key(before))   # viz: sort
    answer = "".join(nums)   # viz: join
    if answer[0] == "0":
        answer = "0"
    sys.stdout.write(answer + "\n")


main()
