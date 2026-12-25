import sys
lines = sys.stdin.read().split("\n")
names = "abcde"
shelf = {name: lines[i].split()[1:] for i, name in enumerate(names)}
for row in lines[6:6 + int(lines[5])]:
    w = row.split()
    op, x = w[0], w[1]
    if op == "same":
        shelf[x] = shelf[w[2]]
    elif op == "copy":
        shelf[x] = shelf[w[2]][:]
    elif op == "add":
        shelf[x].append(w[2])
    elif op == "join":
        shelf[x] = shelf[w[2]] + shelf[w[3]]
    else:
        source = shelf[w[2]]
        i, k = int(w[3]), int(w[4])
        start = max(len(source) + i, 0) if i < 0 else min(i, len(source))
        gone = source[start:start + k]
        del source[start:start + k]
        shelf[x] = gone
    print(len(shelf[x]))
for name in names:
    first = next(n for n in names if shelf[n] is shelf[name])
    print(" ".join([name, first, str(len(shelf[name]))] + shelf[name]))
