import sys

# Brute force: real Python objects. A variable holds a reference to a Box (or None);
# Python assignment copies the reference, never the object, which is exactly the rule here.


class Box:
    def __init__(self, val):
        self.val = val
        self.next = None


lines = sys.stdin.read().split("\n")
m = int(lines[0])
var = {}
out = []


def ref(word):
    return None if word == "null" else var[word]


for line in lines[1:1 + m]:
    p = line.split()
    if p[0] == "print":
        vals = []
        b = ref(p[1])
        while b is not None:
            vals.append(str(b.val))
            b = b.next
        out.append(" ".join(vals) if vals else "null")
    elif p[0].endswith(".next"):
        var[p[0][:-5]].next = ref(p[2])
    elif p[0].endswith(".val"):
        var[p[0][:-4]].val = int(p[2])
    elif p[2] == "new":
        var[p[0]] = Box(int(p[3]))
    elif p[2].endswith(".next"):
        var[p[0]] = var[p[2][:-5]].next
    else:
        var[p[0]] = ref(p[2])
print("\n".join(out))
