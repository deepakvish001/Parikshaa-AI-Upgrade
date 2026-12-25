import sys


def main():
    data = sys.stdin.read().split()
    t, w = data[0], data[1]
    found = [i + 1 for i in range(len(t) - len(w) + 1) if t[i:i + len(w)] == w]
    print(len(found))
    if found:
        print(*found)


main()
