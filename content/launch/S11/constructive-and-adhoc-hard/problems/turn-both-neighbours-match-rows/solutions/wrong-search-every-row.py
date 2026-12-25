import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, s, t = int(data[at]), data[at + 1], data[at + 2]
        at += 3
        paths = {s: []}
        layer = [s]
        while layer and t not in paths:
            later = []
            for row in layer:
                for i in range(1, n - 1):
                    if row[i] == "1":
                        turned = list(row)
                        for j in (i - 1, i + 1):
                            turned[j] = "1" if turned[j] == "0" else "0"
                        turned = "".join(turned)
                        if turned not in paths:
                            paths[turned] = paths[row] + [i + 1]
                            later.append(turned)
            layer = later
        print(-1 if t not in paths else " ".join(map(str, [len(paths[t])] + paths[t])))


main()
