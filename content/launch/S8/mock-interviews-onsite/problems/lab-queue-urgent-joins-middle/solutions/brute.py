import sys


def main():
    data = sys.stdin.read().split("\n")
    line, out = [], []
    for row in data[1:int(data[0]) + 1]:
        p = row.split()
        if p[0] == "J":
            line.append(p[1])
        elif p[0] == "U":
            line.insert((len(line) + 1) // 2, p[1])
        else:
            out.append(line.pop(0) if line else "-1")
    print(*out)


main()
