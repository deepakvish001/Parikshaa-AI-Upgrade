import sys

# Brute force: walk each chain into a string of digits and let Python's big integers add them.
# It works, but it is not what the problem teaches: no list is reversed and no digit is added by hand.
if hasattr(sys, "set_int_max_str_digits"):
    sys.set_int_max_str_digits(0)
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    nums = []
    for _ in range(2):
        n, h = int(data[pos]), int(data[pos + 1])
        pos += 2
        val = [0] + data[pos:pos + n]
        nxt = [0] + [int(x) for x in data[pos + n:pos + 2 * n]]
        pos += 2 * n
        digits = []
        cur = h
        while cur != 0:
            digits.append(val[cur])
            cur = nxt[cur]
        nums.append(int("".join(digits)))
    out.append(str(nums[0] + nums[1]))
print("\n".join(out))
