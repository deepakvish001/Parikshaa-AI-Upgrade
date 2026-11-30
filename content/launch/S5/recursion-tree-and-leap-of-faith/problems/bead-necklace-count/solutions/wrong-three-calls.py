import sys

sys.setrecursionlimit(10000)


# Wrong (too slow): copies the formula R(N(k - 1)) + q - (R(N(k - 1)) - red_prefix(k - 1, back))
# straight into code, and gets R(N(k - 1)) by calling red_prefix(k - 1, 2^(k - 1) - 1), twice.
# Every full count again makes two full counts one level down: about 2^k calls for one question.
def red_prefix(k, p):
    if k == 1:
        return p
    mid = 1 << (k - 1)
    if p < mid:
        return red_prefix(k - 1, p)
    q = p - mid
    back = (1 << k) - 1 - p
    return red_prefix(k - 1, mid - 1) + q - (red_prefix(k - 1, mid - 1) - red_prefix(k - 1, back))


data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(t):
    out.append(str(red_prefix(int(data[1 + 2 * i]), int(data[2 + 2 * i]))))
print("\n".join(out))
