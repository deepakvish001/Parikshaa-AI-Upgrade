import sys

# Brute force (a different method from the count array): sort the values, then
# count each run of equal values. The editorial's slow idea (walk the whole list
# once for every v from -1000 to 1000) is too slow in Python for n = 10^5.
data = sys.stdin.read().split()
n = int(data[0])
a = sorted(int(x) for x in data[1:1 + n])
out = []
i = 0
while i < n:
    j = i
    while j < n and a[j] == a[i]:
        j += 1
    out.append(f"{a[i]} {j - i}")
    i = j
print("\n".join(out))
