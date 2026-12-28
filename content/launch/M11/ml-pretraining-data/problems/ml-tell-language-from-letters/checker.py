import sys


def fail(why):
    print(why)
    sys.exit(1)


rows = open(sys.argv[1]).read().split("\n")
expected = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
at = 1
langs = []
for _ in range(int(rows[0])):
    n_lang, n, m = map(int, rows[at].split())
    at += 1 + n + m
    langs += [n_lang] * m
if len(expected) != len(langs):
    fail("the answer key has the wrong length")
if len(out) != len(langs):
    fail("expected %d labels, found %d" % (len(langs), len(out)))
agree = 0
for i, tok in enumerate(out):
    if not tok.isdigit() or len(tok) > 2 or int(tok) >= langs[i]:
        fail("label %d is not a language of its case" % (i + 1))
    agree += tok == expected[i]
if 100 * agree < 85 * len(out):
    fail("only %d of %d labels agree with the key, below 85 percent" % (agree, len(out)))
