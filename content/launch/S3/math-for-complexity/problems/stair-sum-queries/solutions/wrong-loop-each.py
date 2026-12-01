import sys

# Bug: a loop of n steps for every question. Fine for one small n, far too slow for 10^5 questions
# or for a single n near 10^9.
data = sys.stdin.buffer.read().split()
t = int(data[0])
answers = []
for i in range(t):
    n = int(data[1 + i])
    total = 0
    for step in range(1, n + 1):
        total += step
    answers.append(total)
sys.stdout.write("\n".join(map(str, answers)) + "\n")
