import sys


def read_run(train_ids, test_ids, truth, guess):
    familiar = right = new = new_right = 0
    both = []
    for who, y, g in zip(test_ids, truth, guess):
        seen = False
        for other in train_ids:
            if other == who:
                seen = True
                break
        if y == g:
            right += 1
        if seen:
            familiar += 1
            if who not in both:
                both.append(who)
        else:
            new += 1
            if y == g:
                new_right += 1
    honest = new_right / new if new > 0 else -1.0
    return familiar, right / len(test_ids), honest, sorted(both)


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        a, b = data[at], data[at + 1]
        at += 2
        parts = []
        for size in (a, b, b, b):
            parts.append(data[at:at + size])
            at += size
        familiar, whole, honest, both = read_run(*parts)
        print("%d %.6f %.6f" % (familiar, whole, honest))
        print(*([len(both)] + both))


main()
