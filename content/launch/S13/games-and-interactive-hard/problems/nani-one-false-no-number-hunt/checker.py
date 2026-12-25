import sys


def no(reason):
    print(reason)
    sys.exit(1)


n, q, secret, w = [int(v) for v in open(sys.argv[1]).read().split()]
out = open(sys.argv[3]).read().split()
if len(out) < 2 or any(not (t.isascii() and t.isdigit()) or len(t) > 6 for t in out):
    no("print your number, the count of questions and the lists")
out = [int(t) for t in out]
answer, count, at = out[0], out[1], 2
if count > q:
    no("more than q questions")
fresh, used, lied = set(range(1, n + 1)), set(), False
for k in range(1, count + 1):
    if at >= len(out) or at + 1 + out[at] > len(out):
        no("a list is missing or too short")
    size = out[at]
    read = set(out[at + 1:at + 1 + size])
    at += 1 + size
    if len(read) != size or any(v < 1 or v > n for v in read):
        no("a list must have different numbers from 1 to n")
    if secret > 0:
        yes = secret in read
        if yes and w > 0 and k >= w and not lied:
            yes, lied = False, True
    else:
        weight = w if w > 0 else q - k + 1
        yes = weight * len(fresh & read) + len(used & read) > weight * len(fresh - read) + len(used - read) + len(fresh & read)
    if yes:
        fresh, used = fresh & read, used & read
    else:
        fresh, used = fresh - read, (used - read) | (fresh & read)
if at != len(out):
    no("there is something after the last list")
if len(fresh) + len(used) != 1:
    no("more than one number still fits the answers")
if answer not in fresh | used:
    no("this number does not fit the answers")
sys.exit(0)
