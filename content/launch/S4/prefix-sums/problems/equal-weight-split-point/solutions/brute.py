import sys

# Plainly correct: for every plot i, add up both sides from scratch and compare.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
answer = -1
for i in range(1, n + 1):
    left = sum(a[0:i - 1])     # plots 1..i-1
    right = sum(a[i:n])        # plots i+1..n
    if left == right:
        answer = i
        break
print(answer)
