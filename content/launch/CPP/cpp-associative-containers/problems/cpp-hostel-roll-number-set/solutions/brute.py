import sys

data = sys.stdin.read().split()
seen = []
for t in data[1:1 + int(data[0])]:
    if int(t) not in seen:
        seen.append(int(t))
seen.sort()
print(len(seen))
print(*seen)
