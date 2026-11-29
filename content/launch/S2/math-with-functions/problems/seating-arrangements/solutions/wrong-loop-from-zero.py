import sys


# Wrong: the loop starts at 0, so the very first step multiplies result by 0
# and every answer is 0.
def factorial(n):
    result = 1
    for i in range(n + 1):
        result *= i
    return result


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(factorial(int(data[k]))) for k in range(1, t + 1)))
