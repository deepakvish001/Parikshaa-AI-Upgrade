import sys

# Plainly correct: compute n! mod 10^9 + 7 from scratch for every question.
MOD = 10 ** 9 + 7
data = sys.stdin.read().split()
t = int(data[0])
answers = []
for k in range(t):
    n = int(data[1 + k])
    f = 1
    for i in range(2, n + 1):
        f = f * i % MOD
    answers.append(str(f))
print("\n".join(answers))
