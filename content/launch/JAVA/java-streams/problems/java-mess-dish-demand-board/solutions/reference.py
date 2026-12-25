import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    seen = {}
    for dish in data[2:]:
        seen[dish] = seen.get(dish, 0) + 1
    rows = sorted((-c, d) for d, c in seen.items() if c >= k)
    if not rows:
        print("none")
    for c, d in rows:
        print(d, -c)


main()
