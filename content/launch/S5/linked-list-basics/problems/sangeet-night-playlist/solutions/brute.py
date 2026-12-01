import sys

# Brute force: keep the playlist in a plain Python list and the current song as an index.
# insert / pop shift the songs after the index, so each command can cost O(length).
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
songs = [int(x) for x in data[2:2 + n]]
i = 0 if songs else -1
pos = 2 + n
out = []
for _ in range(q):
    c = data[pos]
    pos += 1
    if c == "add":
        x = int(data[pos])
        pos += 1
        if i == -1:
            songs = [x]
            i = 0
        else:
            songs.insert(i + 1, x)
    elif c == "del":
        if i != -1:
            songs.pop(i)
            if not songs:
                i = -1
            elif i == len(songs):
                i = 0
    elif c == "next":
        if i != -1:
            i = (i + 1) % len(songs)
    else:
        if i != -1:
            i = 0
    out.append(str(songs[i]) if i != -1 else "0")
out.append(" ".join(map(str, songs)) if songs else "EMPTY")
print("\n".join(out))
