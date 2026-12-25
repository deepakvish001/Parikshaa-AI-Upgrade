import sys


def main():
    lines = sys.stdin.read().split("\n")
    m = int(lines[0])
    out = []
    for i in range(1, m + 1):
        values = lines[i].split()[1:]
        head = ["guest", "100", "21"]
        for j in range(3):
            if j < len(values) and values[j] != "?":
                head[j] = values[j]
        bags = values[3:]
        out.append(" ".join(head + [str(len(bags))] + bags))
    print("\n".join(out))


main()
