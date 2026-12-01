import sys

# The statement, word for word, with no merge insight. Keep every parcel in 1 list. Whenever the
# station is free, look at ALL unpacked parcels: among those that have arrived, take the one with
# the earliest arrival (belt 1 first, then the earlier position on its belt). If none has arrived,
# move the clock to the earliest arrival among all unpacked parcels and record the idle stretch.
data = sys.stdin.read().split()
n1, n2 = int(data[0]), int(data[1])
parcels = []
pos = 2
for belt, count in ((1, n1), (2, n2)):
    t = 0
    for idx in range(count):
        t += int(data[pos])
        parcels.append([t, belt, idx, int(data[pos + 1]), None])
        pos += 2
now = 0
longest = 0
left = len(parcels)
while left:
    waiting = [p for p in parcels if p[4] is None and p[0] <= now]
    if not waiting:
        nxt = min(p[0] for p in parcels if p[4] is None)
        longest = max(longest, nxt - now)
        now = nxt
        continue
    p = min(waiting, key=lambda q: (q[0], q[1], q[2]))
    now += p[3]
    p[4] = now
    left -= 1
out = [str(p[4]) for p in parcels if p[1] == 1] + [str(p[4]) for p in parcels if p[1] == 2] + [str(longest)]
print("\n".join(out))
