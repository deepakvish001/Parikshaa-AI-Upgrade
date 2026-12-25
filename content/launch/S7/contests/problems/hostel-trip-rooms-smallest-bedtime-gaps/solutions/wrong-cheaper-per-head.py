import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    n = len(a)
    if n < 2:
        print(-1)
        return
    i = total = 0
    while i < n:
        left = n - i
        if left in (2, 3):
            size = left
        elif left == 4:
            size = 2
        else:
            two, three = a[i:i + 2], a[i:i + 3]
            size = 3 if (max(three) - min(three)) * 2 <= (max(two) - min(two)) * 3 else 2
        room = a[i:i + size]
        total += max(room) - min(room)
        i += size
    print(total)


main()
