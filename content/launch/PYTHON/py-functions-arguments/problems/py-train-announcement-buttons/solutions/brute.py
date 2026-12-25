import sys

rows = sys.stdin.read().split("\n")
n, q, late = map(int, rows[0].split())
table = [rows[i].split() for i in range(1, n + 1)]
print("buttons", n)
for row in rows[n + 1:n + q + 1]:
    what, value = row.split()
    if what == "delay":
        late = int(value)
        print("board", late)
    else:
        name, minute = table[int(value) - 1]
        print(name, int(minute) + late)
