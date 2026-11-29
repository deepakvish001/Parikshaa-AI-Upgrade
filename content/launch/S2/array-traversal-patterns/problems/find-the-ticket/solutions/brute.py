import sys

# Brute force: for every query, collect ALL positions that hold the number,
# then print the smallest one (or -1 if the list is empty).
data = sys.stdin.read().split()
n = int(data[0])
a = data[1:1 + n]
q = int(data[1 + n])
for k in range(q):
    x = data[2 + n + k]
    places = [i + 1 for i in range(n) if int(a[i]) == int(x)]
    print(min(places) if places else -1)
