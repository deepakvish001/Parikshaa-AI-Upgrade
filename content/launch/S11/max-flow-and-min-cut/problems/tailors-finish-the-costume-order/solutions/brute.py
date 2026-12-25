import sys


data = sys.stdin.read().split()
k, w = int(data[0]), int(data[1])
need = [int(x) for x in data[2:2 + k]]
rows = data[2 + k:]
tailors = [(int(rows[3 * i]), int(rows[3 * i + 1]), rows[3 * i + 2]) for i in range(w)]
if any(all(t[2][j] == "0" for t in tailors) for j in range(k)):
    print(-1)
    sys.exit()
minute = 0
while True:
    good = True
    for mask in range(1, 1 << k):
        kinds = [j for j in range(k) if mask >> j & 1]
        made = sum(max(0, minute - a) // p for a, p, s in tailors if any(s[j] == "1" for j in kinds))
        if made < sum(need[j] for j in kinds):
            good = False
            break
    if good:
        break
    minute += 1
print(minute)
