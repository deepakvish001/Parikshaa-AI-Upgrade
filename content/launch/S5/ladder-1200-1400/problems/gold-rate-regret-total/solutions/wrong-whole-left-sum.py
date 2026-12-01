import sys


# Bug: for each right value r it uses the sum of the WHOLE left half, not only of the left values still
# waiting (the ones bigger than r). The smaller left values are then counted with a negative regret.
def sort_count(a):
    n = len(a)
    if n <= 1:
        return a, 0
    m = n // 2
    left, x = sort_count(a[:m])
    right, y = sort_count(a[m:])
    tot = x + y
    nl = len(left)
    whole = sum(left)
    i = 0
    out = []
    for r in right:
        while i < nl and left[i] <= r:
            out.append(left[i])
            i += 1
        tot += whole - (nl - i) * r
        out.append(r)
    out.extend(left[i:])
    return out, tot


data = sys.stdin.buffer.read().split()
n = int(data[0])
p = [int(v) for v in data[1:1 + n]]
print(sort_count(p)[1])
