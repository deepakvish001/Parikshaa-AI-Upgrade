import sys

# Brute force: build every order of shots with an explicit stack, no recursion.
# Each stack entry is one unfinished innings (the shots so far). Count the finished ones.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n = int(data[1 + q])
    count = 0
    stack = [()]
    while stack:
        shots = stack.pop()
        runs = sum(shots)
        if runs == n:
            count += 1
            continue
        for shot in (1, 2, 4):
            if runs + shot <= n:
                stack.append(shots + (shot,))
    out.append(str(count))
print("\n".join(out))
