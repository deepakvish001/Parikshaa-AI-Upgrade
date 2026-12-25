import sys

data = sys.stdin.read().split()
on = [i for i, ch in enumerate(data[1]) if ch == "1"]
if len(on) % 2:
    print(-1)
else:
    half = len(on) // 2
    print(sum(on[-1 - i] - on[i] for i in range(half)))
