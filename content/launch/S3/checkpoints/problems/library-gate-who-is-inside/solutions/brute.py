import sys


def main():
    data = sys.stdin.read().split()
    names = data[1:]
    seen = []
    for name in names:
        if name not in seen:
            seen.append(name)
    inside = sorted(name for name in seen if names.count(name) % 2 == 1)
    print(len(inside))
    if inside:
        print(" ".join(inside))


main()
