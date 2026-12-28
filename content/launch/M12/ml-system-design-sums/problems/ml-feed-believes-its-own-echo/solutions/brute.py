import sys


def next_feed(up, down, m, card, place, click, cap):
    looks = [1.0]
    for u, d in zip(up, down):
        looks.append(looks[-1] * (d + 1) / (u + 1))
    rows = list(zip(card, place, click))
    plain, fair = {}, {}
    for c in range(m):
        shown = 0
        got = []
        for a, b, k in rows:
            if a == c:
                shown += 1
                if k:
                    got.append(b)
        if shown:
            plain[c] = len(got) / shown
            fair[c] = sum(min(cap, 1 / looks[b - 1]) for b in got) / shown

    def finish(score):
        mean = sum(score.values()) / len(score)
        return [round(score.get(c, mean), 9) for c in range(m)]

    plain, fair = finish(plain), finish(fair)
    feeds = []
    for score in (plain, fair):
        feeds.append(sorted(range(m), key=lambda c: (-score[c], c))[:len(looks)])
    worth = [sum(looks[k] * fair[c] for k, c in enumerate(feed)) for feed in feeds]
    return looks, feeds[0], feeds[1], worth[0], worth[1]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, m, n, cap = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        parts = []
        for size in (p - 1, p - 1, n, n, n):
            parts.append([int(x) for x in data[at:at + size]])
            at += size
        up, down, card, place, click = parts
        looks, a, b, wa, wb = next_feed(up, down, m, card, place, click, cap)
        print(" ".join("%.6f" % x for x in looks))
        print(*a)
        print(*b)
        print("%.6f %.6f" % (wa, wb))


main()
