import sys

sys.setrecursionlimit(20000)


# Wrong: the base case is "n == 0 has no digits". That is fine as a stopping point
# for bigger numbers, but the number 0 itself is printed with 1 digit, not 0.
def digit_count(n):
    if n == 0:
        return 0
    return 1 + digit_count(n // 10)


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(digit_count(int(x))) for x in data[1:1 + t]))
