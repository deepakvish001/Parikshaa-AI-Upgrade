import sys

# Mistake: checks "no turn" and "1 quarter turn" only, as if 180 and 270 were not possible.
# When B is A turned 180 or 270 degrees, it prints -1.
data = sys.stdin.read().split()
n = int(data[0])
a = data[1:1 + n]
b = data[1 + n:1 + 2 * n]
turned = ["".join(a[n - 1 - j][i] for j in range(n)) for i in range(n)]
if a == b:
    print(0)
elif turned == b:
    print(90)
else:
    print(-1)
