import sys

# Bug: keeps the window as the SHORTEST piece ending at right that still holds all 3 colours
# (it stops shrinking 1 step early), then adds left. With that window the good first bulbs are
# 0..left, which is left + 1 of them, so every right end that has a good piece loses 1.
data = sys.stdin.buffer.read().split()
n = int(data[0])
s = data[1].decode()
cnt = {"R": 0, "G": 0, "B": 0}
left = 0
ans = 0
for right in range(n):
    cnt[s[right]] += 1
    if cnt["R"] > 0 and cnt["G"] > 0 and cnt["B"] > 0:
        while cnt[s[left]] > 1:
            cnt[s[left]] -= 1
            left += 1
        ans += left
print(ans)
