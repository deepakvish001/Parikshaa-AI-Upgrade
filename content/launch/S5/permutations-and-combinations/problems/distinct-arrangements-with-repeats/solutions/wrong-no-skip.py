import sys

sys.setrecursionlimit(10000)


# Wrong: sorts and uses used[], but never skips an equal letter. Two tiles with the same
# letter are tried in the same seat, so "aab" comes out twice and the count is n!.
def build_arrangements(a, used, cur, out):
    if len(cur) == len(a):
        out.append("".join(cur))
        return
    for i in range(len(a)):
        if used[i]:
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
