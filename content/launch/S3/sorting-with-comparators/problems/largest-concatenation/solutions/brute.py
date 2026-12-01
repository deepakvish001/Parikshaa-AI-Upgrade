import sys
from itertools import permutations

# Plainly correct, small tests only.
# n <= 7: try every order; all results have the same length, so the biggest string is the biggest number.
# Larger n: selection sort with an exact test written with whole numbers: a goes before b when
# a * (10^len(b) - 1) > b * (10^len(a) - 1), which is the same as a followed by b > b followed by a.
data = sys.stdin.read().split()
n = int(data[0])
nums = data[1:1 + n]

if n <= 7:
    answer = max("".join(p) for p in permutations(nums))
else:
    def ahead(a, b):
        return int(a) * (10 ** len(b) - 1) > int(b) * (10 ** len(a) - 1)

    left = nums[:]
    order = []
    while left:
        best = 0
        for i in range(1, len(left)):
            if ahead(left[i], left[best]):
                best = i
        order.append(left.pop(best))
    answer = "".join(order)
print("0" if answer[0] == "0" else answer)
