# Wrong (too slow): tries every order of the tiles and keeps a word only if the list does
# not have it yet. The lookup walks the whole list for each of up to 9! orders.
def build(a, used, cur, out):
    if len(cur) == len(a):
        w = "".join(cur)
        if w not in out:
            out.append(w)
        return
    for i in range(len(a)):
        if not used[i]:
            used[i] = True
            cur.append(a[i])
            build(a, used, cur, out)
            cur.pop()
            used[i] = False


a = sorted(input().strip())
out = []
build(a, [False] * len(a), [], out)
print("\n".join(out))
print(len(out))
