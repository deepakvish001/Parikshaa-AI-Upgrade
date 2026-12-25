import sys


def fill(text, values):
    out = []
    i = 0
    while i < len(text):
        if text[i] == "{":
            j = i + 1
            while j < len(text) and "a" <= text[j] <= "z":
                j += 1
            if j > i + 1 and j < len(text) and text[j] == "}" and text[i + 1:j] in values:
                out.append(values[text[i + 1:j]])
                i = j + 1
                continue
        out.append(text[i])
        i += 1
    return "".join(out)


data = sys.stdin.read().split("\n")
m = int(data[0])
values = {}
for row in data[1:1 + m]:
    name, words = row.split(" ", 1)
    values[name] = words
t = int(data[1 + m])
for text in data[2 + m:2 + m + t]:
    print(fill(text, values))
