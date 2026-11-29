import sys

a, b, k = map(int, sys.stdin.read().split())
# Counts every check of i < b as a round, the last check (the false one) too.
count = 1                 # the first check
last = "NONE"
i = a
while i < b:
    last = i
    i = i + k
    count = count + 1     # one more check comes next
print(count, last)
