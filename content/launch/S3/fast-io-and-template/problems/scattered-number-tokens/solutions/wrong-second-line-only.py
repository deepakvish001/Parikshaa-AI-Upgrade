# Bug: assumes all the numbers are on line 2. input().split() reads only that 1 line, so the
# numbers on later lines are never seen (and a blank line 2 gives an empty list).
n = int(input())
a = list(map(int, input().split()))
best = max(a)
print(sum(a))
print(best, a.index(best) + 1)
