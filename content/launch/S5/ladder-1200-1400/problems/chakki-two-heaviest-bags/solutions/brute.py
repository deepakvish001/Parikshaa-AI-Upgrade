import sys

# Brute force: sort the bags again before every round and take the two heaviest.
data = sys.stdin.read().split()
n = int(data[0])
w = [int(x) for x in data[1:1 + n]]
rounds = 0
while len(w) >= 2:
    w.sort()
    x = w.pop()
    y = w.pop()
    rounds += 1
    if x != y:
        w.append(x - y)
print(rounds, w[0] if w else 0)
