import sys

# Bug: starts from a made-up best ("", 0). When every score is negative, no entry beats 0,
# so it prints the made-up entry instead of a real one.
data = sys.stdin.read().split()
n = int(data[0])
best_name, best_score = "", 0
for i in range(n):
    name, score = data[1 + 2 * i], int(data[2 + 2 * i])
    if score > best_score or (score == best_score and name < best_name):
        best_name, best_score = name, score
print(best_name, best_score)
