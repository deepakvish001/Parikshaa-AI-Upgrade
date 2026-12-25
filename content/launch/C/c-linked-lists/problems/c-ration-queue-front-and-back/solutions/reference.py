import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    i = 1
    line = []
    for _ in range(q):
        op = data[i]
        if op == "F":
            line.insert(0, data[i + 1])
            i += 2
        elif op == "B":
            line.append(data[i + 1])
            i += 2
        else:
            line.insert(int(data[i + 1]) - 1, data[i + 2])
            i += 3
        print(line[0], line[-1])
    print(" ".join(line))


main()
