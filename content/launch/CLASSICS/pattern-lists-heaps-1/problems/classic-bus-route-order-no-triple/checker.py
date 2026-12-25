import sys


def reject(why):
    print(why)
    sys.exit(1)


counts = list(map(int, open(sys.argv[1]).read().split()))
best = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
if len(got) != 1:
    reject("the output must be one string")
word = got[0]
if word.strip("abc"):
    reject("only the letters a, b and c may appear")
for ch, limit in zip("abc", counts):
    if word.count(ch) > limit:
        reject("letter " + ch + " is used more often than there are buses")
    if ch * 3 in word:
        reject("three " + ch + " stand in a row")
want = len(best[0])
if len(word) != want:
    reject("the board has length %d, expected %d" % (len(word), want))
