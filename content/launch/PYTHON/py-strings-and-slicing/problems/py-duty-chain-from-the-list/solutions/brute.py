import sys

t = sys.stdin.readline().rstrip("\n")
names = []
word = ""
for ch in t + " ":
    if ch == " ":
        if word != "":
            names.append(word)
        word = ""
    else:
        word += ch
got = names[0]
for name in names[1:]:
    got = got + " > " + name
print(got)
