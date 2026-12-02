import sys

# Mistake (edge case): turns the diary into a set of days, as if each day held at most 1 mistake.
# When 2 mistakes share a day, their 4 reviews are counted only once.
data = sys.stdin.buffer.read().split()
m = int(data[0])
d = set(int(x) for x in data[1:1 + m])
cnt = {}
for x in d:
    for off in (1, 3, 7, 21):
        cnt[x + off] = cnt.get(x + off, 0) + 1
keys = sorted(cnt)
sys.stdout.write(str(len(keys)) + "\n" + "\n".join(f"{k} {cnt[k]}" for k in keys) + "\n")
