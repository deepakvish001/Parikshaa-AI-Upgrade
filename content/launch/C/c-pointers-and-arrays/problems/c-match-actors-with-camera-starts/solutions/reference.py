import sys


def main():
    lines = sys.stdin.read().split("\n")
    w = int(lines[0])
    ready = [int(x) for x in lines[1].split()][1:]
    starts = [int(x) for x in lines[2].split()][1:]
    n = len(ready)
    waiting = []
    head = 0
    nxt = 0
    shots = 0
    for s in starts:
        while nxt < n and ready[nxt] <= s:
            waiting.append(ready[nxt])
            nxt += 1
        while head < len(waiting) and waiting[head] < s - w:
            head += 1
        if head < len(waiting):
            head += 1
            shots += 1
    print(shots)


main()
