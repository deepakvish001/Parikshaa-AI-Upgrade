import sys


# Wrong: skips 0 when counting even values, as if 0 were neither even nor odd.
# 0 % 2 == 0, so 0 is even.
def stats(a):
    total = 0
    evens = 0
    for x in a:
        total += x
        if x != 0 and x % 2 == 0:
            evens += 1
    return total, evens


data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
total, evens = stats(a)
print(total, evens)
