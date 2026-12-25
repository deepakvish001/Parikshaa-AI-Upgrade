import sys

data = sys.stdin.read().split()
n = int(data[0])
limit = int(data[1])
stops = []
for i in range(n):
    name = data[2 + 2 * i].lower()
    fare = int(data[3 + 2 * i])
    if fare >= limit and name not in stops:
        stops.append(name)
stops.sort()
print(len(stops))
for name in stops:
    print(name)
