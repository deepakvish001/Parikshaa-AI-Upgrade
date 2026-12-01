import sys

# Bug: adds only days 0..k-1, so it prints 2^k - 1: 0 for k = 0 and about half the answer otherwise.
data = sys.stdin.read().split()
t = int(data[0])
answers = []
for i in range(t):
    k = int(data[1 + i])
    answers.append(str(sum(2 ** day for day in range(k))))
print("\n".join(answers))
