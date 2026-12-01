import sys

# Reads the clerk's code as "letter, then digits", writes out the wagons and compares
# with s. It never asks whether the code is the RIGHT code: a1a2, a03 and b0 all expand
# to a correct list of wagons and get YES.


def expand(c, limit):
    built = []
    total = 0
    i = 0
    while i < len(c):
        ch = c[i]
        if not ch.isalpha():
            return None
        j = i + 1
        while j < len(c) and c[j].isdigit():
            j += 1
        if j == i + 1:
            return None  # a letter without a count
        num = c[i + 1:j]
        if len(num) > 7:
            return None
        total += int(num)
        if total > limit:
            return None
        built.append(ch * int(num))
        i = j
    return "".join(built)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    s, c = data[1 + 2 * k], data[2 + 2 * k]
    out.append("YES" if expand(c, len(s)) == s else "NO")
print("\n".join(out))
