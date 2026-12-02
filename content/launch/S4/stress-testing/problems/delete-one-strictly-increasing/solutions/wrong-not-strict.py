import sys

# Tempting: the right method, but the bad place is a[i] > a[i + 1], so 2 equal neighbours are
# not seen as a problem. The statement asks for strictly increasing, where 7 7 is not allowed.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]


def works(skip):
    b = a[:skip] + a[skip + 1:]
    return all(b[k] <= b[k + 1] for k in range(len(b) - 1))


bad = -1
for i in range(n - 1):
    if a[i] > a[i + 1]:
        bad = i
        break
if bad == -1:
    print("YES 1")
elif works(bad):
    print("YES", bad + 1)
elif works(bad + 1):
    print("YES", bad + 2)
else:
    print("NO")
