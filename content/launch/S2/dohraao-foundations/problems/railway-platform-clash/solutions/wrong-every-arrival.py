import sys

# Wrong (too slow): the busiest minute is always some arrival minute, which is true,
# but this checks every train at every arrival: n * n = 4.9 * 10^9 checks for n = 70000.
data = sys.stdin.buffer.read().split()
n = int(data[0])
arr, dep = [], []
for k in range(n):
    a, d = data[1 + 2 * k].decode(), data[2 + 2 * k].decode()
    arr.append(int(a[:2]) * 60 + int(a[3:]))
    dep.append(int(d[:2]) * 60 + int(d[3:]))
best = 0
for i in range(n):
    here = 0
    for j in range(n):
        if arr[j] <= arr[i] < dep[j]:
            here += 1
    if here > best:
        best = here
print(best)
