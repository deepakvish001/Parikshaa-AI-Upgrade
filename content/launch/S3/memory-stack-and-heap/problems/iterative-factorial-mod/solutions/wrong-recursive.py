import sys

# Bug: fact(n) = n * fact(n - 1) as recursion. It nests n calls deep, and Python stops at
# about 1000 nested calls (RecursionError), so n = 10^6 crashes.
MOD = 10 ** 9 + 7


def fact(n):
    if n == 0:
        return 1
    return n * fact(n - 1) % MOD


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(fact(int(data[1 + k]))) for k in range(t)))
