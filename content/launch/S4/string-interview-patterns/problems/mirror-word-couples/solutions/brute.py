import sys

# Plainly correct: try every ordered pair (i, j) with i != j, glue the 2 words and check the result.
lines = sys.stdin.read().split("\n")
n = int(lines[0])
words = [(lines[i] if i < len(lines) else "").strip("\r") for i in range(1, n + 1)]
total = 0
for i in range(n):
    for j in range(n):
        if i != j:
            t = words[i] + words[j]
            if t == t[::-1]:
                total += 1
print(total)
