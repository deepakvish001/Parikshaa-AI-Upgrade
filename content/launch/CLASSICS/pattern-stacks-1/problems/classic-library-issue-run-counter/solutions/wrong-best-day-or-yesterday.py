import sys

data = sys.stdin.read().split()
best, last, run, out = -1, -1, 0, []
for day, books in enumerate(map(int, data[1:]), 1):
    run = run + 1 if books >= last else 1
    if books >= best:
        run, best = day, books
    last = books
    out.append(run)
print(*out)
