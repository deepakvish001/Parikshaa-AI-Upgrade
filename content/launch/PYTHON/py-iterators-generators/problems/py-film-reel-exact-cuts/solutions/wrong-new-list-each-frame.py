import sys


def cut(reel, k):
    batch = []
    for _ in range(k):
        frame = next(reel, None)
        if frame is None:
            break
        batch = batch + [frame]
    return batch


def seek(reel, x):
    return x in reel


def main():
    words = iter(sys.stdin.read().split())
    n, q = int(next(words)), int(next(words))
    frames = [int(next(words)) for _ in range(n)]
    pulled = [0]

    def roll():
        for frame in frames:
            pulled[0] += 1
            yield frame

    reel = roll()
    for _ in range(q):
        command = next(words)
        if command == "cut":
            batch = cut(reel, int(next(words)))
            print(len(batch), sum(batch), pulled[0])
        elif command == "seek":
            found = seek(reel, int(next(words)))
            print("yes" if found else "no", pulled[0])
        else:
            left = sum(1 for _ in reel)
            print(left, pulled[0])


main()
