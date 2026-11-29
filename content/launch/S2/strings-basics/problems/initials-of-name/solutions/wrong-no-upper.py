import sys


# Wrong: finds every word correctly but forgets to make the first letter capital,
# so "ravi kumar" gives r.k instead of R.K.
def initials_of(name):
    r = ""
    for i in range(len(name)):
        if name[i] != " " and (i == 0 or name[i - 1] == " "):
            if r != "":
                r += "."
            r += name[i]
    return r


lines = sys.stdin.read().split("\n")
t = int(lines[0])
print("\n".join(initials_of(lines[1 + k]) for k in range(t)))
