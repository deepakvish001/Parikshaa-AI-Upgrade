import sys


# Wrong: runs the loop over all n students. After the middle it keeps going, so every pair
# is printed a second time from the other side ("6 12" after "12 6"), and the middle pairs with itself.
def print_pairs(a):
    n = len(a)
    lines = []
    for i in range(n):
        lines.append(f"{a[i]} {a[n - 1 - i]}")
    return lines


data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print("\n".join(print_pairs(a)))
