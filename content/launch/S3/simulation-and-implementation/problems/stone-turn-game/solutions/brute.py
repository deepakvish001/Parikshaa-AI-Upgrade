import sys

# Plainly correct: play every turn. Find the largest pile (strict > keeps the leftmost on
# a tie), take half rounded up, and note who took the last marble of a pile. Tiny tests only.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
who = ["?"] * n
turn = 0
while max(a) > 0:
    turn += 1
    best = 0
    for i in range(1, n):
        if a[i] > a[best]:
            best = i
    a[best] -= (a[best] + 1) // 2
    if a[best] == 0:
        who[best] = "A" if turn % 2 == 1 else "B"
print(turn)
print("".join(who))
