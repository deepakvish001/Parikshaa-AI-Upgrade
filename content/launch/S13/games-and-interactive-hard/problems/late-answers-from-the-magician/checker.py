import sys


def no(reason):
    print(reason)
    sys.exit(1)


n, d, q, x = [int(v) for v in open(sys.argv[1]).read().split()]
out = open(sys.argv[3]).read().split()
if len(out) < 2 or any(not (w.isascii() and w.isdigit()) or len(w) > 19 for w in out):
    no("print your number, the count of questions and the questions")
answer, count, asked = int(out[0]), int(out[1]), [int(w) for w in out[2:]]
if len(asked) != count:
    no("the count and the list of questions do not agree")
if count > q:
    no("more than q questions")
if any(m < 1 or m > n for m in asked):
    no("a question is not from 1 to n")
levels = [1] * (d + 1)
while levels[-1] < n:
    levels.append(levels[-1] + levels[-1 - d])


def trouble(low, high, waiting):
    level = lost = 0
    while levels[level] < high - low + 1:
        level += 1
    while lost < d and not low <= waiting[lost] < high:
        lost += 1
    return level + lost


low, high = 1, n
for k in range(d, count):
    old, waiting = asked[k - d], asked[k - d + 1:k + 1]
    if x > 0:
        yes = x <= old
    elif old < low or old >= high:
        yes = old >= high
    else:
        a, b = trouble(low, old, waiting), trouble(old + 1, high, waiting)
        yes = a > b or a == b and old - low + 1 >= high - old
    if yes:
        high = min(high, old)
    else:
        low = max(low, old + 1)
if low != high:
    no("more than one number still fits the answers")
if answer != low:
    no("this number does not fit the answers")
sys.exit(0)
