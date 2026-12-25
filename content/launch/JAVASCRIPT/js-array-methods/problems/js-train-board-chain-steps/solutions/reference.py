import sys


def main():
    data = sys.stdin.read().split("\n")
    n = int(data[0])
    start = []
    for i in range(1, n + 1):
        name, platform, delay = data[i].split()
        start.append((name, int(platform), int(delay)))
    views = [start]
    for line in data[n + 2:n + 2 + int(data[n + 1])]:
        parts = line.split()
        op, source = parts[0], views[int(parts[1])]
        if op == "show":
            print(" ".join(f"{a}/{b}/{c}" for a, b, c in source) or "empty")
        elif op == "late":
            views.append([t for t in source if t[2] >= int(parts[2])])
        elif op == "half":
            views.append(source[int(parts[2])::2])
        elif op == "add":
            views.append([(a, b, c + int(parts[2]) + i) for i, (a, b, c) in enumerate(source)])
        elif op == "sort":
            column = 1 if parts[2] == "platform" else 2
            views.append(sorted(source, key=lambda t: t[column]))
        else:
            views.append(source[:int(parts[2])])


main()
