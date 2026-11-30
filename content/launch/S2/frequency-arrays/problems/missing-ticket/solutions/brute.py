import sys

# Brute force: for each ticket number t from 1 to n, search the whole list for t.
# The first t that is not found is the lost ticket.
data = sys.stdin.read().split()
n = int(data[0])
tickets = [int(x) for x in data[1:n]]
answer = -1
for t in range(1, n + 1):
    found = False
    for x in tickets:
        if x == t:
            found = True
            break
    if not found:
        answer = t
        break
print(answer)
