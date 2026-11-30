import sys


# Wrong: finds the average with integer division, which throws away the fraction.
# For 7000 7001 7001 the real average is 7000.67, but total // n gives 7000,
# so the day with 7000 is wrongly counted as "at or above".
def count_at_or_above(a):
    n = len(a)
    total = 0
    for i in range(n):
        total += a[i]
    average = total // n
    count = 0
    for i in range(n):
        if a[i] >= average:
            count += 1
    return count


data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(count_at_or_above(a))
