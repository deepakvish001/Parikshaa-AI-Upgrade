import sys

# Brute force: really run the machine with a list of slots (letters stand for values).
data = sys.stdin.read().split()
t = int(data[0])
for q in range(t):
    s = data[1 + q]
    slots = []
    best = 0
    ok = True
    for c in s:
        if c in "+-*/":
            if len(slots) < 2:
                ok = False
                break
            b = slots.pop()
            a = slots.pop()
            slots.append("(" + a + c + b + ")")
        else:
            slots.append(c)
        best = max(best, len(slots))
    if ok and len(slots) != 1:
        ok = False
    print(best if ok else "INVALID")
