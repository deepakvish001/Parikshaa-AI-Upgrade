import sys


def no(why):
    print(why)
    sys.exit(1)


data = list(map(int, open(sys.argv[1]).read().split()))
n, s = data[0], data[1:]
want = open(sys.argv[2]).read().split()
got = open(sys.argv[3], errors="replace").read().split()
if not got:
    no("no output")
if len(got[0]) > 9 or (got[0] != "-1" and not (got[0].isascii() and got[0].isdigit())):
    no("the first line must be a number")
even = int(got[0])
if even == -1:
    if len(got) != 1:
        no("text after -1")
    if want[0] != "-1":
        no("a book exists, but the answer says -1")
    sys.exit(0)
rows = got[1:]
if len(rows) != n:
    no(f"{len(rows)} lines in the book, need {n}")
ones = 0
for i, row in enumerate(rows):
    if len(row) != n:
        no(f"line {i + 1} has {len(row)} characters, need {n}")
    if row[i] != ".":
        no(f"line {i + 1} needs a dot at place {i + 1}")
    if len(row) - row.count("0") - row.count("1") - row.count("2") != 1:
        no(f"line {i + 1} has a character that is not 0, 1 or 2")
    if row.count("1") + 2 * row.count("2") != s[i]:
        no(f"trader {i + 1} does not get the number he named")
    ones += row.count("1")
swap = {"0": "2", "1": "1", "2": "0", ".": "."}
for i, column in enumerate(zip(*rows)):
    if "".join(swap[c] for c in column) != rows[i]:
        no(f"trader {i + 1} and another trader do not share 2 skins")
if ones != 2 * even:
    no(f"the book has {ones // 2} even splits, the first line says {even}")
if want[0] == "-1":
    no("the book is right but the expected answer says there is none: tell the authors")
if even > int(want[0]):
    no(f"{even} even splits, fewer are possible")
if even < int(want[0]):
    no("better than the expected answer: tell the authors")
sys.exit(0)
