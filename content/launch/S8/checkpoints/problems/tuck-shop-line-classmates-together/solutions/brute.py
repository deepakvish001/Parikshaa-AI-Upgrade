import sys


def main():
    data = sys.stdin.read().split("\n")
    line = []
    out = []
    for row in data[1 : int(data[0]) + 1]:
        part = row.split()
        if part[0] == "J":
            s, c = int(part[1]), int(part[2])
            if all(x[0] != s for x in line):
                at = len(line)
                for i in range(len(line) - 1, -1, -1):
                    if line[i][1] == c:
                        at = i + 1
                        break
                line.insert(at, (s, c))
        elif part[0] == "L":
            s = int(part[1])
            line = [x for x in line if x[0] != s]
        else:
            out.append(line.pop(0)[0] if line else -1)
    print("\n".join(map(str, out)))


main()
