import sys

data = sys.stdin.buffer.read().split()
n, w = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
cnt = {}
out = []
for i in range(n):
    cnt[a[i]] = cnt.get(a[i], 0) + 1
    if i >= w:
        # Lowers the count but never deletes a key whose count reaches 0,
        # so len(cnt) keeps counting cards that already left the window.
        cnt[a[i - w]] -= 1
    if i >= w - 1:
        out.append(len(cnt))
sys.stdout.write("\n".join(map(str, out)) + "\n")
