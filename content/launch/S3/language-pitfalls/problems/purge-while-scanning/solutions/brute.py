import sys

# Plainly correct: follow the statement word for word on a real list. pos walks the album as
# it stands; a removed photo makes the next one slide into pos, so pos moves on only after a keep.
data = sys.stdin.read().split()
n, t = int(data[0]), int(data[1])
album = [int(x) for x in data[2:2 + n]]
pos = 0
while pos < len(album):
    x = album[pos]
    if x < t or (pos > 0 and album[pos - 1] == x):
        del album[pos]
    else:
        pos += 1
print(len(album))
print(" ".join(map(str, album)) if album else "NONE")
