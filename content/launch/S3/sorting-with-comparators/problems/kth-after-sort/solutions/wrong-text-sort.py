import sys

# Bug: sorts the prices as text, not as numbers. Text compares digit by digit, so "1000" comes
# before "25" and "9" comes after "10". Only prices with the same number of digits stay right.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
prices = sorted(data[2:2 + n])
out = [prices[int(data[2 + n + i]) - 1].decode() for i in range(q)]
sys.stdout.write("\n".join(out) + "\n")
