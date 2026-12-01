import sys

# Brute force: after each new line, add up the lines from the bottom of the page upwards; the
# first time the sum is 0, strike off those lines. O(n^2) in the worst case.
data = sys.stdin.read().split()
n = int(data[0])
page = []
strikes = 0
for v in map(int, data[1:1 + n]):
    page.append(v)
    s = 0
    for t in range(len(page) - 1, -1, -1):
        s += page[t]
        if s == 0:
            del page[t:]
            strikes += 1
            break
print(strikes, len(page))
if page:
    print(" ".join(map(str, page)))
