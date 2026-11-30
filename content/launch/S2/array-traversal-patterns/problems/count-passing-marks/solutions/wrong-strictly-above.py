import sys


# Wrong: uses > instead of >=, so a student who scores exactly the pass mark
# is counted as failed.
def count_passing(a, p):
    count = 0
    for i in range(len(a)):
        if a[i] > p:
            count += 1
    return count


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, p = int(data[pos]), int(data[pos + 1])
    pos += 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    out.append(str(count_passing(a, p)))
print("\n".join(out))
