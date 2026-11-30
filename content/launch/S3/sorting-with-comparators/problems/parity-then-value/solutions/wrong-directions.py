import sys

# Bug: 2 separate sorts with the directions mixed up: the evens from big to small and the odds
# from small to big.
data = sys.stdin.buffer.read().split()
n = int(data[0])
nums = [int(t) for t in data[1:1 + n]]
evens = sorted((x for x in nums if x % 2 == 0), reverse=True)
odds = sorted(x for x in nums if x % 2 != 0)
sys.stdout.write(" ".join(map(str, evens + odds)) + "\n")
