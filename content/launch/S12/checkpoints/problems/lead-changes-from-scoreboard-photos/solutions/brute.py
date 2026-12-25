import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    photos = {(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)}
    end_a = max(x for x, _ in photos)
    end_b = max(y for _, y in photos)
    by_total = {}
    for x, y in photos:
        by_total.setdefault(x + y, set()).add((x, y))
    if (end_a, end_b) not in photos or any(len(v) > 1 for v in by_total.values()):
        print(-1)
        return
    layer = {(0, 0, 0): 0}
    for total in range(1, end_a + end_b + 1):
        new = {}
        for (x, y, last), count in layer.items():
            for p, q in ((x + 1, y), (x, y + 1)):
                if p > end_a or q > end_b:
                    continue
                if total in by_total and (p, q) not in by_total[total]:
                    continue
                now = 1 if p > q else 2 if q > p else last
                value = count + (1 if last and now != last else 0)
                if value > new.get((p, q, now), -1):
                    new[(p, q, now)] = value
        layer = new
    print(max(layer.values()) if layer else -1)


main()
