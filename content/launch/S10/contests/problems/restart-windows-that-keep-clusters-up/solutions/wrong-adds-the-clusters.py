import sys

data = list(map(int, sys.stdin.read().split()))
c, k = data[0], data[1]
answer = 0
for i in range(c):
    s, h = data[2 + 2 * i], data[3 + 2 * i]
    room = min(k, s - h)
    if room == 0:
        answer = -1
        break
    answer += (s + room - 1) // room
print(answer)
