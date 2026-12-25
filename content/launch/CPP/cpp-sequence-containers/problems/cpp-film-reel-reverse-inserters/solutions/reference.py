import sys
from collections import deque


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    reel = deque()
    for line in lines[1:q + 1]:
        t = list(map(int, line.split()))
        if t[0] == 4:
            got = []
            for v in reversed(reel):
                if len(got) == t[1]:
                    break
                got.append(v)
            print(*got) if got else print("-")
            continue
        clip = range(t[1], t[1] + t[2])
        if t[0] == 2:
            reel.extend(clip)
        elif t[0] == 1:
            reel.extendleft(reversed(clip))
        else:
            title = reel.popleft() if reel else None
            reel.extendleft(reversed(clip))
            if title is not None:
                reel.appendleft(title)
    h = 0
    for v in reel:
        h = (h * 131 + v) % 1000000007
    print(len(reel), h)


main()
