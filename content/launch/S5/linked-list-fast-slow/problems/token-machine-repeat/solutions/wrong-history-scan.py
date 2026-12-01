import sys

# Slow idea: keep every token in a plain list and scan the whole list for each new token.
# Correct, but about L^2 / 2 comparisons for a sequence of L tokens (L can be 2 * 10^5).
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for q in range(t):
    m, c, x = int(data[1 + 3 * q]), int(data[2 + 3 * q]), int(data[3 + 3 * q])
    history = []
    while True:
        found = -1
        for i in range(len(history)):
            if history[i] == x:
                found = i
                break
        if found != -1:
            out.append(f"{len(history)} {len(history) - found}")
            break
        history.append(x)
        x = (x * x + c) % m
print("\n".join(out))
