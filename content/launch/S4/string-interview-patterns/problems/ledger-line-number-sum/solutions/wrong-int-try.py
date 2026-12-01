import sys

# Mistake: "if int() accepts it, it is a number". Python's int() also accepts "1_000" (underscores
# between digits), which is not a plain integer token, so such tokens are wrongly counted.
count, total = 0, 0
for tok in sys.stdin.read().split():
    try:
        v = int(tok)
    except ValueError:
        continue
    count += 1
    total += v
print(count, total)
