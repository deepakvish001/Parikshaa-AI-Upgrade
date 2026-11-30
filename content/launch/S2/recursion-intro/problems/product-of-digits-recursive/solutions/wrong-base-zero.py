import sys

sys.setrecursionlimit(20000)


# Wrong: stops at n == 0 and returns 0 there, like a digit SUM would.
# Every product then ends with "* 0", so every answer is 0.
def digit_product(n):
    if n == 0:
        return 0
    return (n % 10) * digit_product(n // 10)


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(digit_product(int(x))) for x in data[1:1 + t]))
