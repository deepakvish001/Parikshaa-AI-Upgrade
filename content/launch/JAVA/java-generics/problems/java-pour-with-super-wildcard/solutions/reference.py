import sys


def main():
    data = sys.stdin.read().split("\n")
    lines = [[] for _ in range(5)]
    for i in range(1, int(data[0]) + 1):
        part = data[i].split()
        if part[0] == "A":
            lines[0].append(part[1])
        elif part[0] == "O":
            lines[1].append(part[1])
        else:
            a, b, k = int(part[1]), int(part[2]), int(part[3])
            moved = min(k, len(lines[a]))
            lines[b] += lines[a][:moved]
            del lines[a][:moved]
            print(moved)
    for line in lines:
        print(" ".join(line) if line else "-")


main()
