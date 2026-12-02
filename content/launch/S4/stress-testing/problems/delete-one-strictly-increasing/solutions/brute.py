import sys

# Plainly correct: remove each position in turn, from the left, and check the rest.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
answer = "NO"
for j in range(n):
    b = a[:j] + a[j + 1:]
    if all(b[k] < b[k + 1] for k in range(len(b) - 1)):
        answer = f"YES {j + 1}"
        break
print(answer)
