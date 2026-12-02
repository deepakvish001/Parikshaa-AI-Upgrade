import sys

# An independent check that also works for 10^18: bit b of the answer is 1 exactly when an odd
# count of the numbers l..r have bit b set. Count the numbers 0..n with bit b set directly:
# the pattern of bit b repeats every 2^(b + 1) numbers, with 2^b ones in each repeat.


def ones_upto(n, b):
    if n < 0:
        return 0
    block = 1 << (b + 1)
    full, rem = divmod(n + 1, block)
    return full * (1 << b) + max(0, rem - (1 << b))


data = sys.stdin.read().split()
q = int(data[0])
for k in range(q):
    l, r = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    ans = 0
    for b in range(61):
        if (ones_upto(r, b) - ones_upto(l - 1, b)) % 2 == 1:
            ans |= 1 << b
    print(ans)
