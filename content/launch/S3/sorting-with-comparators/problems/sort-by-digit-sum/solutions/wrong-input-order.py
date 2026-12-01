import sys

# Bug: sorts by the digit sum only. Python's sort is stable, so numbers with the same digit sum
# keep their input order instead of going from small to big.
data = sys.stdin.buffer.read().split()
n = int(data[0])
values = [int(x) for x in data[1:1 + n]]
values.sort(key=lambda v: sum(int(c) for c in str(v)))
sys.stdout.write(" ".join(map(str, values)) + "\n")
