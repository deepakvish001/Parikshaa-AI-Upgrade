import sys

# Plainly correct: for each of Kabir's stickers, look through Riya's list for an unused
# sticker with the same id. If there is one, mark it used and make a page.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
b = [int(x) for x in data[2 + n:2 + n + m]]
used = [False] * n
pages = 0
for y in b:
    for i in range(n):
        if not used[i] and a[i] == y:
            used[i] = True
            pages += 1
            break
print(pages)
