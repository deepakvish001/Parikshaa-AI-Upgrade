import sys

# Plainly correct: for every start, extend the stretch letter by letter and count the stretches
# where the 3 counts are equal.
data = sys.stdin.read().split()
n, s = int(data[0]), data[1]
ans = 0
for l in range(n):
    cnt = {"a": 0, "b": 0, "c": 0}
    for r in range(l, n):
        cnt[s[r]] += 1
        if cnt["a"] == cnt["b"] == cnt["c"]:
            ans += 1
print(ans)
