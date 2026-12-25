import sys

data = sys.stdin.read().split("\n")
for i in range(1, int(data[0]) + 1):
    k, typed = data[i].split(" ", 1)
    code = [c for c in typed if c not in " -"]
    n = len(code)
    line = ""
    for p, c in enumerate(code):
        if p and p % 4 == 0:
            line += "-"
        line += c if n - p <= int(k) else "*"
    print(line)
