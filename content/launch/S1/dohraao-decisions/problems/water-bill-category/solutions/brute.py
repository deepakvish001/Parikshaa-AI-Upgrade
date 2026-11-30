# Copies the slab table row by row: each slab is checked on its own with both ends,
# so the order of the checks does not matter at all.
import sys

data = sys.stdin.read().split()
u = int(data[0])
if 0 <= u and u <= 10:
    print("LOW")
if 11 <= u and u <= 25:
    print("MEDIUM")
if 26 <= u and u <= 50:
    print("HIGH")
if u >= 51:
    print("VERY HIGH")
