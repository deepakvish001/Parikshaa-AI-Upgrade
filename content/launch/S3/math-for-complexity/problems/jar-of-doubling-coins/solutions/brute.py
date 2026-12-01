import sys

# Plainly correct: add the coins of every day 0..k. Python integers never overflow.
data = sys.stdin.read().split()
t = int(data[0])
answers = []
for i in range(t):
    k = int(data[1 + i])
    answers.append(str(sum(2 ** day for day in range(k + 1))))
print("\n".join(answers))
