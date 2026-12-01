import sys

# WRONG: thinks 1 change fixes 1 unit of the difference, so prints |r - g|.
# A change takes 1 from the bigger count AND gives 1 to the smaller count.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    s = data[pos + 1]
    pos += 2
    r = s.count(b"R")
    out.append("-1" if n % 2 == 1 else str(abs(r - (n - r))))
sys.stdout.write("\n".join(out) + "\n")
