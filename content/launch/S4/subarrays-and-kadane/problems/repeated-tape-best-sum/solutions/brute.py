import sys

# Plainly correct: build the whole roll (k copies of the pattern) and try every piece
# with a running sum from each start. Only for small n * k.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
v = [int(x) for x in data[2:2 + n]]
tape = v * k
best = None
for s in range(len(tape)):
    run = 0
    for e in range(s, len(tape)):
        run += tape[e]
        if best is None or run > best:
            best = run
print(best)
