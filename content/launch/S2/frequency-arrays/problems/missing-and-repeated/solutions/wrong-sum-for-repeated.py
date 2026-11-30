import sys


# Wrong: finds the missing number with a seen array, then takes the repeated number from the
# sum alone: sum - n(n + 1)/2. But the sum also lost the missing value, so that difference is
# repeated - missing, not repeated. One sum cannot tell the two numbers apart.
def repeated_and_missing(a):
    n = len(a)
    seen = [False] * (n + 1)
    for x in a:
        seen[x] = True
    missing = 0
    for v in range(1, n + 1):
        if not seen[v]:
            missing = v
    repeated = sum(a) - n * (n + 1) // 2
    return repeated, missing


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
repeated, missing = repeated_and_missing(a)
print(repeated, missing)
