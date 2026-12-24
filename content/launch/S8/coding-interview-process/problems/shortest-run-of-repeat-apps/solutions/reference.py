import sys


def noisy_stretch(apps, k):
    # Return (start, length), or (0, 0).
    seen = {}
    noisy = 0
    left = 0
    start, length = 0, 0
    for right, app in enumerate(apps):
        seen[app] = seen.get(app, 0) + 1  # viz: add
        if seen[app] == 2:
            noisy += 1
        while noisy >= k:
            if length == 0 or right - left + 1 < length:
                start, length = left + 1, right - left + 1
            gone = apps[left]  # viz: cut
            if seen[gone] == 2:
                noisy -= 1
            seen[gone] -= 1
            left += 1
    return start, length


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*noisy_stretch(data[2:], data[1]))


main()
