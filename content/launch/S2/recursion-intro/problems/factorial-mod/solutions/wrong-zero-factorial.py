import sys

sys.setrecursionlimit(20000)

MOD = 1000000007


# Wrong: the base case returns n for n <= 1. That is right for 1! = 1,
# but it says 0! = 0, while 0! is 1.
def fact_mod(n):
    if n <= 1:
        return n
    return n * fact_mod(n - 1) % MOD


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(fact_mod(int(x))) for x in data[1:1 + t]))
