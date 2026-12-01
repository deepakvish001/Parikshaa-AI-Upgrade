import sys

# Bug (speed): starts from list a and inserts every number of b one by one. For each one it scans
# from the start of the result to find its place, then calls insert. Each scan is a Python loop
# over up to n + m numbers: about m * (n + m) = 3 * 10^9 steps when every b is larger than every a.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
result = [int(t) for t in data[2:2 + n]]
for t in data[2 + n:2 + n + m]:
    x = int(t)
    k = 0
    while k < len(result) and result[k] <= x:
        k += 1
    result.insert(k, x)
sys.stdout.write(" ".join(map(str, result)) + "\n")
