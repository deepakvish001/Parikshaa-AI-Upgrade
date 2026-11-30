import sys

# Bug (speed): the answers are right, but list.count walks all n values for every query.
# With 10^5 values and 10^5 queries that is 10^10 comparisons; 2 binary searches need
# about 34 steps per query.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = list(map(int, data[2:2 + n]))
out = []
for j in range(q):
    out.append(str(a.count(int(data[2 + n + j]))))
sys.stdout.write("\n".join(out) + "\n")
