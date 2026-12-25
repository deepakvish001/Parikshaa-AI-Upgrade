import sys


def main():
    board = "".join(sys.stdin.read().split())
    every = [""]
    for _ in range(6):
        every = [s + c for s in every for c in "012345" if c not in s]
    far = 1000
    dist = {s: far for s in every}
    dist["123450"] = 0
    changed = True
    while changed:
        changed = False
        for s in every:
            z = s.index("0")
            for y in range(6):
                if abs(y // 3 - z // 3) + abs(y % 3 - z % 3) == 1:
                    t = list(s)
                    t[z], t[y] = t[y], t[z]
                    t = "".join(t)
                    if dist[t] + 1 < dist[s]:
                        dist[s] = dist[t] + 1
                        changed = True
    print(-1 if dist[board] == far else dist[board])


main()
