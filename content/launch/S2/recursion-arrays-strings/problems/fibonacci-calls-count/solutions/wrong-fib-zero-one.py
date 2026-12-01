import sys

sys.setrecursionlimit(20000)

calls = 0


# Wrong: the base case returns 1 for both n = 0 and n = 1, so fib(0) = 1
# and every value is shifted by one place (fib(3) comes out as 3, not 2).
def fib(n):
    global calls
    calls += 1
    if n <= 1:
        return 1
    return fib(n - 1) + fib(n - 2)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n = int(data[1 + k])
    calls = 0
    value = fib(n)
    out.append(f"{value} {calls}")
print("\n".join(out))
