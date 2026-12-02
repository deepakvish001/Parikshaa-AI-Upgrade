import sys

# Mistake: takes the XOR of all masks as "the features exactly 1 user has". XOR keeps a bit when
# an odd number of users have it, so a feature that 3 users have is counted too.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
all_and, any_or, odd = a[0], 0, 0
for m in a:
    all_and &= m
    any_or |= m
    odd ^= m
print(all_and, any_or, bin(odd).count("1"))
