import sys


def neighbours(n, left, right):
    # left[v] and right[v] are the assistants of v (0 for none). Return a list nxt of size n + 1.
    nxt = [0] * (n + 1)
    head = 1
    while head:
        first = last = 0
        person = head
        while person:
            for child in (left[person], right[person]):
                if child:
                    if last:
                        nxt[last] = child
                    else:
                        first = child
                    last = child  # viz: take
            person = nxt[person]
        head = left[head] or right[head]
    return nxt


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    left = [0] + data[1::2]
    right = [0] + data[2::2]
    print(*neighbours(n, left, right)[1:])


main()
