import sys

# Brute force: find any east cart directly followed by a west cart, settle that clash,
# and start the search again, until no such pair is left.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
changed = True
while changed:
    changed = False
    for i in range(len(a) - 1):
        if a[i] > 0 and a[i + 1] < 0:
            x, y = a[i], -a[i + 1]
            if x > y:
                del a[i + 1]
            elif x < y:
                del a[i]
            else:
                del a[i:i + 2]
            changed = True
            break
print(len(a))
if a:
    print(" ".join(map(str, a)))
