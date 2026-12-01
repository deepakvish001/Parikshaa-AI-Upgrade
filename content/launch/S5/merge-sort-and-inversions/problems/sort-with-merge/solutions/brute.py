import sys

# Brute force: split the same way, and in each merge count the right numbers that are smaller than
# the biggest left number (exactly those go first while a left number still waits). Sort with sorted().
sys.setrecursionlimit(10000)


def jumps_of(arr):
    if len(arr) <= 1:
        return 0, arr
    half = (len(arr) + 1) // 2  # the left half gets the extra number, like mid = (lo + hi) // 2
    cl, left = jumps_of(arr[:half])
    cr, right = jumps_of(arr[half:])
    here = sum(1 for x in right if x < left[-1])
    return cl + cr + here, sorted(left + right)


data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
count, s = jumps_of(a)
print(" ".join(map(str, s)))
print(count)
