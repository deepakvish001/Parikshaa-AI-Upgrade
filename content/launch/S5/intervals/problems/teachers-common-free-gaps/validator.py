import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split("\n")
if data and data[-1] == "":
    data.pop()
if not data:
    fail("empty input")
t = int(data[0])
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
line = 1
sum_k = 0
sum_c = 0
for case in range(1, t + 1):
    if line >= len(data):
        fail(f"case {case}: missing k S E")
    parts = data[line].split()
    line += 1
    if len(parts) != 3:
        fail(f"case {case}: expected k S E")
    k, s, e = map(int, parts)
    if k < 1:
        fail(f"case {case}: k = {k} < 1")
    if not 0 <= s < e <= 10**6:
        fail(f"case {case}: need 0 <= S < E <= 10^6")
    sum_k += k
    if sum_k > 2 * 10**4:
        fail("sum of k is over 2 * 10^4")
    for i in range(k):
        if line >= len(data):
            fail(f"case {case}: missing teacher {i + 1}")
        nums = list(map(int, data[line].split()))
        line += 1
        if not nums:
            fail(f"line {line}: empty teacher line")
        c = nums[0]
        if c < 0 or len(nums) != 1 + 2 * c:
            fail(f"line {line}: expected c and then 2c numbers")
        sum_c += c
        if sum_c > 4 * 10**4:
            fail("sum of c is over 4 * 10^4")
        prev_r = -1
        for j in range(c):
            l, r = nums[1 + 2 * j], nums[2 + 2 * j]
            if not 0 <= l < r <= 10**6:
                fail(f"line {line}: need 0 <= l < r <= 10^6, got {l} {r}")
            if l < prev_r:
                fail(f"line {line}: one teacher's periods must be in time order and must not overlap")
            prev_r = r
if line != len(data):
    fail("extra lines at the end")
