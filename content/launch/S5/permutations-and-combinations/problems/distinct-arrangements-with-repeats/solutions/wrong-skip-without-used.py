import sys

sys.setrecursionlimit(10000)


# Wrong: skips a letter whenever it equals the letter before it, without asking whether
# that earlier copy is already used. So the second copy of a letter can never be placed,
# and every word with a repeated letter is lost.
def build_arrangements(a, used, cur, out):
    if len(cur) == len(a):
        out.append("".join(cur))
        return
    for i in range(len(a)):
        if used[i]:
            continue
        if i > 0 and a[i] == a[i - 1]:
            continue
        used[i] = True
        cur.append(a[i])
        build_arrangements(a, used, cur, out)
        cur.pop()
        used[i] = False


s = sys.stdin.readline().strip()
a = sorted(s)
out = []
build_arrangements(a, [False] * len(a), [], out)
out.append(str(len(out)))
sys.stdout.write("\n".join(out) + "\n")
