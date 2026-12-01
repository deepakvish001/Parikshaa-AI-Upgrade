import sys

# Plays the rounds one by one: everyone shorter than the student just in front steps out together.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n = int(data[pos])
    h = [int(v) for v in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    rounds = 0
    while True:
        keep = [h[0]] + [h[i] for i in range(1, len(h)) if not h[i] < h[i - 1]]
        if len(keep) == len(h):
            break
        h = keep
        rounds += 1
    print(rounds)
