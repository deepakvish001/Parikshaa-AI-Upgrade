import sys

# Plainly correct and independent of the 64-bit question: multiply the absolute values
# digit by digit on decimal strings (schoolbook), fix the sign, and compare with L
# as Python integers.
def mul_digits(x, y):
    xs, ys = str(x)[::-1], str(y)[::-1]
    res = [0] * (len(xs) + len(ys))
    for i, dx in enumerate(xs):
        for j, dy in enumerate(ys):
            res[i + j] += int(dx) * int(dy)
    for k in range(len(res) - 1):
        res[k + 1] += res[k] // 10
        res[k] %= 10
    return int("".join(map(str, res[::-1])))


data = sys.stdin.read().split()
n, L = int(data[0]), int(data[1])
lines = []
for i in range(n):
    a, b = int(data[2 + 2 * i]), int(data[3 + 2 * i])
    p = mul_digits(abs(a), abs(b))
    if (a < 0) != (b < 0):
        p = -p
    lines.append("YES" if p <= L else "NO")
lines.append(str(lines.count("YES")))
print("\n".join(lines))
