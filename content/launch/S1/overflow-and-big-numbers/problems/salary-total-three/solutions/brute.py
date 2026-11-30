# Adds the 3 bills digit by digit, like column addition in a ledger, with a carry.
import sys

data = sys.stdin.read().split()
width = max(len(x) for x in data[:3])
nums = [x.rjust(width, "0") for x in data[:3]]
digits = []
carry = 0
for i in range(width - 1, -1, -1):
    s = int(nums[0][i]) + int(nums[1][i]) + int(nums[2][i]) + carry
    digits.append(str(s % 10))
    carry = s // 10
while carry:
    digits.append(str(carry % 10))
    carry //= 10
print("".join(reversed(digits)))
