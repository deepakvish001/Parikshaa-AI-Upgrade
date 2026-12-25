import sys


def show(name, d):
    print(name + " " + (" ".join(k + "=" + str(d[k]) for k in sorted(d)) or "-"))


lines = sys.stdin.read().split("\n")
store = [w for w in lines[0].split() if w != "-"]
asked = [w for w in lines[1].split() if w != "-"]
shelf = store[:]
short = {}
for w in asked:
    if w in shelf:
        shelf.remove(w)
    else:
        short[w] = short.get(w, 0) + 1
left = {}
for w in shelf:
    left[w] = left.get(w, 0) + 1
show("left:", left)
show("short:", short)
print("pieces:", len(store), len(asked))
