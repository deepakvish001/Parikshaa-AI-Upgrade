import math
import sys
from operator import mul


def no(why):
    print(why)
    sys.exit(1)


def dot(a, b):
    return sum(map(mul, a, b))


given = open(sys.argv[1]).read().split()
text = open(sys.argv[3]).read()
if "the inputs were changed" in text:
    no("the function changed its input")
words = text.split()
at, to = 1, 0
for case in range(1, int(given[0]) + 1):
    m, n = int(given[at]), int(given[at + 1])
    at += 2
    a = [float(x) for x in given[at:at + m * n]]
    at += m * n
    if len(words) < to + m * n:
        no("case %d: too few numbers" % case)
    try:
        q = [float(x) for x in words[to:to + m * n]]
    except ValueError:
        no("case %d: a word is not a number" % case)
    to += m * n
    if not all(abs(x) <= 2 for x in q):
        no("case %d: a number is not finite or is above 1" % case)
    a = [a[j::n] for j in range(n)]
    q = [q[j::n] for j in range(n)]
    for i in range(n):
        for j in range(i + 1):
            if abs(dot(q[i], q[j]) - (i == j)) > 1e-12:
                no("case %d: columns %d and %d of Q: dot product %.3g" % (case, j, i, dot(q[i], q[j])))
    for j in range(n):
        size = math.sqrt(dot(a[j], a[j]))
        rest = a[j]
        for i in range(j + 1):
            f = dot(q[i], a[j])
            rest = [x - f * y for x, y in zip(rest, q[i])]
        if math.sqrt(dot(rest, rest)) > 1e-11 * size:
            no("case %d: column %d of A is not a mix of the first %d columns of Q" % (case, j, j + 1))
        if not dot(q[j], a[j]) > 0:
            no("case %d: column %d of Q points the wrong way" % (case, j))
if len(words) != to:
    no("too many numbers")
sys.exit(0)
