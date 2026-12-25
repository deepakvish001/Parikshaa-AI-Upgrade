import sys


def main():
    data = sys.stdin.read().split()
    m, k = int(data[0]), int(data[1])
    left = [int(x) for x in data[2:2 + m]]
    total = sum(left)
    loop = []

    def place(twins):
        if len(loop) == total:
            return twins + (loop[-1] == loop[0]) == k
        for colour in range(m):
            if left[colour]:
                left[colour] -= 1
                add = 1 if loop and loop[-1] == colour + 1 else 0
                loop.append(colour + 1)
                if twins + add <= k and place(twins + add):
                    return True
                loop.pop()
                left[colour] += 1
        return False

    if place(0):
        print(*loop)
    else:
        print(-1)


main()
