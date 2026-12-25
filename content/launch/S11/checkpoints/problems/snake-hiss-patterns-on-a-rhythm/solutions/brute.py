import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    q = int(data[1])
    places = {}
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            places.setdefault(s[i:j], []).append(i)
    groups = [p for p in places.values() if len(p) > 1]
    for k in map(int, data[2:2 + q]):
        print(sum(1 for p in groups if all((x - p[0]) % k == 0 for x in p)))


main()
