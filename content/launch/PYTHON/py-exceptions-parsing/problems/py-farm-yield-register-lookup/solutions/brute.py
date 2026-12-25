import sys

words = sys.stdin.read().split()
a, b, c, q = map(int, words[:4])
at = 4
size = {}
for _ in range(a):
    size[words[at]] = int(words[at + 1])
    at += 2
count = {}
for _ in range(b):
    count[words[at]] = words[at + 1]
    at += 2
nick = {}
for _ in range(c):
    nick[words[at]] = words[at + 1]
    at += 2
for name in words[at:at + q]:
    real = name
    if real in nick:
        real = nick[real]
    if real not in size or real not in count:
        print("missing")
    elif count[real] == "-":
        print("pending")
    elif size[real] == 0:
        print("fallow")
    else:
        print(int(count[real]) // size[real])
