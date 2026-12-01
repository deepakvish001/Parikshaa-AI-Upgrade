import sys

# Plainly correct: put every badge number in a set, then list the numbers 1..n that are not in it.
data = sys.stdin.read().split()
n = int(data[0])
present = set(int(x) for x in data[1:1 + n])
missing = [x for x in range(1, n + 1) if x not in present]
print(" ".join(map(str, missing)) if missing else "NONE")
