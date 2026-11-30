import sys


# Wrong: packs the boxes of 6 first. Every sweet then fits in boxes of 6 and singles,
# no box of 12 is ever used, and 30 sweets take 5 boxes instead of 3.
def pack_order(n):
    half = n // 6
    rest = n % 6
    dozen = rest // 12
    single = rest % 12
    return dozen, half, single, dozen + half + single


data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for x in data[1:1 + t]:
    out.append(" ".join(map(str, pack_order(int(x)))))
print("\n".join(out))
