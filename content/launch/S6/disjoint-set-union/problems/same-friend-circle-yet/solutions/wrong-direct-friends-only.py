import sys


def main():
    data = sys.stdin.read().split()
    seen = set()
    for i in range(2, len(data), 3):
        t, a, b = data[i], data[i + 1], data[i + 2]
        if t == "1":
            seen.add((a, b))
            seen.add((b, a))
        else:
            print("yes" if a == b or (a, b) in seen else "no")


main()
