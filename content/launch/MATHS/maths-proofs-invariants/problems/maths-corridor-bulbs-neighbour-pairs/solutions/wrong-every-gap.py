import sys

data = sys.stdin.read().split()
on = [i for i, ch in enumerate(data[1]) if ch == "1"]
if len(on) % 2:
    print(-1)
else:
    print(on[-1] - on[0] if on else 0)
