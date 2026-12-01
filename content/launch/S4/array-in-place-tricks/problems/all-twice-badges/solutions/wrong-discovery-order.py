import sys

# Mistake: prints the repeated cards in the order their second scans were found, and forgets
# to sort them. The statement asks for increasing order.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
twice = []
for i in range(n):
    v = abs(a[i])
    if a[v - 1] < 0:
        twice.append(v)
    else:
        a[v - 1] = -a[v - 1]
print(" ".join(map(str, twice)) if twice else "NONE")
