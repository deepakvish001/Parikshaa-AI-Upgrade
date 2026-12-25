import sys


def main():
    data = sys.stdin.read().split()
    seen = set()
    for i in range(int(data[0])):
        key = data[1 + 2 * i] + " " + data[2 + 2 * i]
        print("old" if key in seen else "new")
        seen.add(key)
    print(len(seen))


main()
