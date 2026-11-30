import sys

sys.setrecursionlimit(10000)


# Wrong: the outer bag is given depth 0 instead of 1, so every bag pays one level too little
# (the outer bag pays nothing at all).
def parse_bag(s, pos, depth):
    pos += 1
    weight = 0
    while s[pos].isdigit():
        weight = weight * 10 + (ord(s[pos]) - 48)
        pos += 1
    pay = weight * depth
    while s[pos] == "(":
        inner, pos = parse_bag(s, pos, depth + 1)
        pay += inner
    return pay, pos + 1


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    out.append(str(parse_bag(data[1 + q], 0, 0)[0]))
print("\n".join(out))
