import sys

# Mistake: picks the right shows, but prints the chosen ids sorted by id instead of in the
# order the shows happen. Show 7 can run before show 2, and then "2 7" is the wrong order.
data = sys.stdin.buffer.read().split()
n = int(data[0])
shows = sorted((int(data[2 + 2 * i]), i + 1, int(data[1 + 2 * i])) for i in range(n))
last_end, chosen = -1, []
for e, sid, s in shows:
    if s >= last_end:
        chosen.append(sid)
        last_end = e
chosen.sort()
print(len(chosen))
print(" ".join(map(str, chosen)))
