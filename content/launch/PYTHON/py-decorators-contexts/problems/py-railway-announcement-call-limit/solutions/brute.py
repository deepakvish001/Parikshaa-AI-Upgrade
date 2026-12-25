import sys

lines = sys.stdin.read().split("\n")
a, b, q = map(int, lines[0].split())
quota = {"P": a, "G": a, "L": b}
done = {"P": 0, "G": 0, "L": 0}
for line in lines[1:q + 1]:
    w = line.split()
    kind = w[0]
    if done[kind] == quota[kind]:
        print("silent")
        continue
    done[kind] += 1
    if kind == "P":
        text = "platform for " + w[1]
    elif kind == "G":
        text = "gate for " + w[1]
    else:
        text = w[1] + " late by " + (w[2] if len(w) == 3 else "5")
    print(text + " (" + str(done[kind]) + ")")
print("runs", done["P"], done["G"], done["L"])
