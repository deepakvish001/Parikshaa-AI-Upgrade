import sys

# Mistake: counts it the other way round, as if each student chose 1 of the k switches:
# k^n instead of n^k. For 3 students and 2 switches it prints 8 instead of 9.
MOD = 1_000_000_007
data = sys.stdin.buffer.read().split()
t = int(data[0])
print("\n".join(str(pow(int(data[2 + 2 * c]), int(data[1 + 2 * c]), MOD)) for c in range(t)))
