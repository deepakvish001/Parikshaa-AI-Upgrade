import sys

# Brute force: walk the stay one minute at a time from the entry minute. The first 60
# minutes are covered by the 20; after that, a new half hour starts at minutes 61, 91, 121, ...
data = sys.stdin.read().split()
n = int(data[0])
out = []
for i in range(n):
    a, b = data[1 + i], data[1 + n + i]
    start = int(a[:2]) * 60 + int(a[3:])
    end = int(b[:2]) * 60 + int(b[3:])
    fee = 20
    for minute in range(1, end - start + 1):
        if minute > 60 and (minute - 61) % 30 == 0:
            fee += 10
    out.append(str(fee))
print(" ".join(out))
