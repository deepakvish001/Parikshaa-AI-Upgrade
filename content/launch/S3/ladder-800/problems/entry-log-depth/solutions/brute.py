import sys

# Plainly correct. Short logs: try start = 0, 1, 2, ... and replay the log; the first start
# for which the room never holds fewer than 0 people is the answer, and the replay gives the
# largest crowd. Long logs: replay once and, whenever someone leaves an empty room, decide
# that 1 more person must have been inside at the start.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    s = data[pos + 1]
    pos += 2
    if len(s) <= 2000:
        start = 0
        while True:
            people, most, ok = start, start, True
            for ch in s:
                people += 1 if ch == "+" else -1
                if people < 0:
                    ok = False
                    break
                most = max(most, people)
            if ok:
                break
            start += 1
    else:
        start, people = 0, 0
        for ch in s:
            if ch == "+":
                people += 1
            elif people == 0:
                start += 1
            else:
                people -= 1
        people, most = start, start
        for ch in s:
            people += 1 if ch == "+" else -1
            most = max(most, people)
    lines.append(f"{start} {most}")
print("\n".join(lines))
