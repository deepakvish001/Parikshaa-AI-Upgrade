import sys
lines = sys.stdin.read().split("\n")
q = int(lines[0])
box = []
for line in lines[1:q + 1]:
    p = line.split()
    c = p[1]
    if p[0] == "put":
        box.append((c, p[2], p[3]))
    elif p[0] == "areas":
        print(len(set(a for k, a, i in box if k == c)))
    else:
        got = [i for k, a, i in box if k == c and a == p[2]]
        print(" ".join(got) if got else "empty")
        if p[0] == "take":
            box = [t for t in box if not (t[0] == c and t[1] == p[2])]
