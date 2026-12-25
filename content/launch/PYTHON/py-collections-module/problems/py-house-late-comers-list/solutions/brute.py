import sys

lines = sys.stdin.read().split("\n")
k = int(lines[0])
tally = {}
for w in lines[1].split():
    if w != "-":
        tally[w] = tally.get(w, 0) + 1
done = []
while tally:
    best = None
    for name in tally:
        if best is None or tally[name] > tally[best]:
            best = name
    c = tally.pop(best)
    if len(done) >= k and c < done[-1][1]:
        break
    done.append((best, c))
for name, c in done:
    print(name, c)
if not done:
    print("none")
