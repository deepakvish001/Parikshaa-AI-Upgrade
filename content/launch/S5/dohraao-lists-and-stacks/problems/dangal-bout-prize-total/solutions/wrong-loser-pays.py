import sys

# Mistake: thinks every bout pays the LOSER's strength. Each wrestler except the strongest loses
# once, so it prints the sum of all strengths minus the biggest one.


def min_prize(s):
    return sum(s) - max(s)


data = sys.stdin.buffer.read().split()
n = int(data[0])
print(min_prize([int(v) for v in data[1:1 + n]]))
