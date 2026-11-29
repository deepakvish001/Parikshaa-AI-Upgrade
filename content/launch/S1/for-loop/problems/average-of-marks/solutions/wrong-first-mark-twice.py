import sys

data = sys.stdin.read().split()
n = int(data[0])
total = int(data[1])                     # starts the total with mark 1 ...
for i in range(1, n + 1):                # ... and then adds mark 1 again in the loop
    total += int(data[i])
print(f"{total / n:.2f}")
