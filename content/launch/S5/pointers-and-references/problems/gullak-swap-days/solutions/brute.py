import sys

# Brute force: keep the two gullaks as real objects and let Aman and Bina hold references to them.
# A swap exchanges the two references (who holds which gullak); money goes into the object held.


class Gullak:
    def __init__(self, money):
        self.money = money


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    aman, bina = Gullak(int(data[pos])), Gullak(int(data[pos + 1]))
    m = int(data[pos + 2])
    pos += 3
    for _ in range(m):
        c = data[pos]
        pos += 1
        if c == "S":
            aman, bina = bina, aman
        else:
            x = int(data[pos])
            pos += 1
            (aman if c == "A" else bina).money += x
    out.append(f"{aman.money} {bina.money}")
print("\n".join(out))
