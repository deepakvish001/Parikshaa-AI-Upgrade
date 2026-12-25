import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    k, L = int(data[1]), int(data[2])
    words = sorted(data[3:])
    found = []
    for i in range(len(s) - k * L + 1):
        if sorted(s[i + t * L:i + (t + 1) * L] for t in range(k)) == words:
            found.append(i + 1)
    print(len(found))
    if found:
        print(*found)


main()
