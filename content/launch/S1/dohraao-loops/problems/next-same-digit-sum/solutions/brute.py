# A literal way: the digit sum is taken from the text of each number, and the search tries
# every m from n + 1 up to 10 * n, keeping the first match.
import sys

n = int(sys.stdin.read().split()[0])
target = sum(int(c) for c in str(n))
answer = -1
for m in range(n + 1, 10 * n + 1):
    if answer == -1 and sum(int(c) for c in str(m)) == target:
        answer = m
        break
print(answer)
