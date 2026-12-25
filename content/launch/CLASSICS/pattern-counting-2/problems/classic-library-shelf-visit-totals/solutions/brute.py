import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    lines = [(int(data[1 + 2 * i]), data[2 + 2 * i]) for i in range(n)]
    places = set()
    for _, name in lines:
        parts = name.split(".")
        for k in range(1, len(parts) + 1):
            places.add(".".join(parts[:k]))
    for place in sorted(places):
        total = sum(v for v, name in lines if name == place or name.startswith(place + "."))
        print(total, place)


main()
