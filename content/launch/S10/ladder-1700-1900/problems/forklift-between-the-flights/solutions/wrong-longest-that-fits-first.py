import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    left = sorted(data[2:2 + n], reverse=True)
    blocks = list(zip(data[2 + n::2], data[3 + n::2])) + [(10**18, 10**18)]
    now = 0
    for start, end in blocks:
        while left:
            fits = next((x for x in left if now + x <= start), None)
            if fits is None:
                break
            left.remove(fits)
            now += fits
        if not left:
            break
        now = max(now, end)
    print(now)


main()
