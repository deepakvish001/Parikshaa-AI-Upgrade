import sys

words = open(sys.argv[1]).read().split()
n, d, ring = int(words[0]), int(words[1]), words[2]
expected = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()


def no(reason):
    print(reason)
    sys.exit(1)


if len(got) != 1:
    no("expected exactly one word")
if got[0] == "-1":
    if expected != ["-1"]:
        no("said -1 but a painting exists")
    sys.exit(0)
s = got[0]
if len(s) != n or any(c not in "RYG" for c in s):
    no("not a string of n colours")
score = 0
for i in range(n):
    if ring[i] != "." and ring[i] != s[i]:
        no("a painted petal was changed")
    step = ("RYG".index(s[(i + 1) % n]) - "RYG".index(s[i])) % 3
    if step == 0:
        no("two touching petals have one colour")
    score += 1 if step == 1 else -1
if score != d:
    no("wrong turn score")
if expected == ["-1"]:
    no("a valid painting where the reference found none")
