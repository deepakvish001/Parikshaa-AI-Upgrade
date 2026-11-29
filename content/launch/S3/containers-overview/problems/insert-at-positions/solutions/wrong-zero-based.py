import sys

# Bug: uses p as a 0-based index. Position p (counted from 1) is index p - 1, so every student
# lands 1 place too far right. list.insert never complains: an index past the end just appends.
data = sys.stdin.buffer.read().split()
q = int(data[0])
line = []
for i in range(q):
    p = int(data[1 + 2 * i])
    x = int(data[2 + 2 * i])
    line.insert(p, x)
sys.stdout.write(" ".join(map(str, line)) + "\n")
