import sys

# Bug: simulates every loop instead of counting with a formula.
# Correct counts, but shape A alone is 10^9 steps for n = 10^9, and shape B is 10^18.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    c, n = data[1 + 2 * q], int(data[2 + 2 * q])
    runs = 0
    if c == "A":
        for i in range(n):
            runs += 1
    elif c == "B":
        for i in range(n):
            for j in range(n):
                runs += 1
    elif c == "C":
        i = 1
        while i <= n:
            runs += 1
            i *= 2
    else:
        for i in range(n):
            for j in range(i, n):
                runs += 1
    out.append(runs)
print("\n".join(map(str, out)))
