import sys

# Brute force: for every house, look at every other house and add its loudness
# if it stands right next to this one (the house numbers differ by exactly 1).
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
noise = []
for i in range(n):
    total = 0
    for j in range(n):
        if j == i - 1 or j == i + 1:
            total += a[j]
    noise.append(str(total))
print(" ".join(noise))
