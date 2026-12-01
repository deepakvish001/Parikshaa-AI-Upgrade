import sys

# Treats a mark equal to the pass mark as a fail ("<= p"). The statement says a student
# fails a subject only with a mark BELOW p; a mark of exactly p passes.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, p = int(data[pos]), int(data[pos + 1])
    marks = data[pos + 2:pos + 2 + n]
    pos += 2 + n
    first = 0
    for i in range(n):
        if int(marks[i]) <= p:
            first = i + 1
            break
    out.append(str(first))
sys.stdout.write("\n".join(out) + "\n")
