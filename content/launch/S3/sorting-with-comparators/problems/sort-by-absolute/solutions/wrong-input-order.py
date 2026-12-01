import sys

# Bug: sorts by the size only. Python's sort is stable, so for x and -x the one that came first
# in the input stays first, even when it is the positive one.
data = sys.stdin.buffer.read().split()
n = int(data[0])
vals = [int(x) for x in data[1:1 + n]]
vals.sort(key=abs)
sys.stdout.write(" ".join(map(str, vals)) + "\n")
