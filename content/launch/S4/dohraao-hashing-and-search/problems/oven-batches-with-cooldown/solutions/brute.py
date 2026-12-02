import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, c = int(data[0]), int(data[1])
    left = {}
    for t in data[2:2 + n]:
        left[t] = left.get(t, 0) + 1
    ready = {t: 1 for t in left}   # the first minute type t may be baked again
    minute, done = 0, 0
    # Each minute bake the allowed type with the most batches left; when no type is allowed,
    # jump straight to the first minute at which one is (those minutes are idle).
    while done < n:
        minute += 1
        allowed = [t for t in left if left[t] > 0 and ready[t] <= minute]
        if not allowed:
            minute = min(ready[t] for t in left if left[t] > 0) - 1
            continue
        best = max(allowed, key=lambda t: left[t])
        left[best] -= 1
        ready[best] = minute + c + 1
        done += 1
    print(minute)


main()
