import sys

# Plainly correct and slow: selection sort. Each round, scan what is left and take the entry
# that ranks first (higher score, or equal score and smaller name). O(n^2) compares.
data = sys.stdin.read().split()
n = int(data[0])
left = [(data[1 + 2 * i], int(data[2 + 2 * i])) for i in range(n)]
lines = []
while left:
    best = 0
    for j in range(1, len(left)):
        name, score = left[j]
        bname, bscore = left[best]
        if score > bscore or (score == bscore and name < bname):
            best = j
    name, score = left.pop(best)
    lines.append(f"{name} {score}")
print("\n".join(lines))
