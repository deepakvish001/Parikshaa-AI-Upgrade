import sys

lines = sys.stdin.read().split("\n")
total = 0
for line in lines[1:int(lines[0]) + 1]:
    word, text = line.split()
    value = int(text)
    out = ["in " + c for c in word]
    out.append("bat " + text)
    for c in word[::-1]:
        if c == "P":
            value = value + value
        elif value >= 5:
            value = value - 5
        else:
            value = 0
        out.append("out " + c + " " + str(value))
    total += value
    print(", ".join(out))
print("total", total)
