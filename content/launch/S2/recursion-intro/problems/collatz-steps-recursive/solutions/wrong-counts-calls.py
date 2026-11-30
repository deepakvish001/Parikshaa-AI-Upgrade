import sys

sys.setrecursionlimit(20000)


# Wrong: the base case returns 1, so the function counts the calls (the numbers
# on the path, 1 included) instead of the steps between them. Every answer is 1 too big.
def steps_to_one(n):
    if n == 1:
        return 1
    if n % 2 == 0:
        return 1 + steps_to_one(n // 2)
    return 1 + steps_to_one(3 * n + 1)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    out.append(str(steps_to_one(int(data[1 + q]))))
print("\n".join(out))
