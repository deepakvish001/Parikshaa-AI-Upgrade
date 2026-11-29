import sys

# Bug: list.remove(x) searches for x from the front of the list every time, then shifts the
# rest. With 50000 kept numbers in front of 50000 removable ones, every remove walks past
# the 50000 kept numbers first: about 2.5 * 10^9 steps. Correct, but far too slow.
data = sys.stdin.buffer.read().split()
n, d = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
for x in list(a):
    if x % d == 0:
        a.remove(x)
out = [str(n - len(a)), " ".join(map(str, a)) if a else "EMPTY"]
for i in range(len(a)):
    if a[i] % 2 == 0:
        a[i] *= 2
out.append(" ".join(map(str, a)) if a else "EMPTY")
sys.stdout.write("\n".join(out) + "\n")
