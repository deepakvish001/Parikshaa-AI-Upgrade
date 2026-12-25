import sys


def main():
    words = iter(sys.stdin.read().split())
    n, q = int(next(words)), int(next(words))
    frames = [int(next(words)) for _ in range(n)]
    at = 0
    for _ in range(q):
        command = next(words)
        if command == "cut":
            k = int(next(words))
            part = frames[at:at + k]
            at += len(part)
            print(len(part), sum(part), at)
        elif command == "seek":
            x = int(next(words))
            found = "no"
            while at < n and found == "no":
                if frames[at] == x:
                    found = "yes"
                at += 1
            print(found, at)
        else:
            left = n - at
            at = n
            print(left, at)


main()
