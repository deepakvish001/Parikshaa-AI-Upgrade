import sys

words = sys.stdin.read().split()
values = [int(w) for w in words[1:1 + int(words[0])]]
limit = 2 ** 53 - 1
print(sum(values), max(values), len([v for v in values if abs(v) > limit]))
