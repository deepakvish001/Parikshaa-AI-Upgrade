import sys


def main():
    data = sys.stdin.read().split()
    n, high, low = int(data[0]), int(data[1]), int(data[2])
    t = [int(v) for v in data[3:3 + n]]
    state = ""
    for i in range(n):
        ring = "0"
        for j in range(i, -1, -1):
            if t[j] >= high:
                ring = "1"
                break
            if t[j] <= low:
                break
        state += ring
    blocks = [b for b in state.split("0") if b]
    print(len(blocks), max((len(b) for b in blocks), default=0))


main()
