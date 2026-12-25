import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    ends = []
    sizes = []
    for x in data[1:]:
        best = -1
        for r in range(len(ends)):
            if ends[r] == x - 1 and (best < 0 or sizes[r] < sizes[best]):
                best = r
        if best < 0:
            ends.append(x)
            sizes.append(1)
        else:
            ends[best] = x
            sizes[best] += 1
    print("YES" if min(sizes) >= 3 else "NO")


main()
