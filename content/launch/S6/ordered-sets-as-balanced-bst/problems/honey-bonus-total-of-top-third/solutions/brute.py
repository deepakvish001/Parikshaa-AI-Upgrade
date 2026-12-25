import sys


def main():
    data = sys.stdin.read().split()
    jars = []
    for i in range(1, len(data), 2):
        v = int(data[i + 1])
        if data[i] == "add":
            jars.append(v)
        else:
            jars.remove(v)
        t = (len(jars) + 2) // 3
        print(sum(sorted(jars, reverse=True)[:t]))


main()
