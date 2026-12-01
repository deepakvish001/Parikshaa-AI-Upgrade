import sys

# WRONG: "whoever needs less finishes first". Inside 1 round the queue order decides, not
# the size of the need: with k = 5, needs 9 and 6 both finish in round 2, person 1 first.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[2:2 + n]]
order = sorted(range(1, n + 1), key=lambda i: (a[i - 1], i))
sys.stdout.write(" ".join(map(str, order)) + "\n")
