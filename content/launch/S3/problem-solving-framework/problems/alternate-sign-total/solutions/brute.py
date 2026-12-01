import sys

# Plainly correct: walk every move. Odd moves add i, even moves subtract i. O(n) per question.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n = int(data[1 + q])
    pos = 0
    for i in range(1, n + 1):
        if i % 2 == 1:
            pos += i
        else:
            pos -= i
    out.append(str(pos))
print("\n".join(out))
