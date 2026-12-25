import sys
d = list(map(int, sys.stdin.read().split()))
names = ["Letter", "Registered", "Express"]
for i in range(d[0]):
    level, w = d[1 + 2 * i], d[2 + 2 * i]
    fees = [w, w + 20, (w + 20) * 3]
    for j in range(level):
        print(names[j], "in", fees[j])
    print("pay", fees[level - 1])
    for j in range(level - 1, -1, -1):
        print(names[j], "out", fees[j])
