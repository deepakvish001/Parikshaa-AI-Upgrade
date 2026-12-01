import sys

# Mistake: only asks "does Riya have this id at all?" with a set. A sticker of Riya's is then
# used again for every copy Kabir has, so it counts min(1, a) * b pages instead of min(a, b).
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
riya = set(data[2:2 + n])
pages = 0
for y in data[2 + n:2 + n + m]:
    if y in riya:
        pages += 1
print(pages)
