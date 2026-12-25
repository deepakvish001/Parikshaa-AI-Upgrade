import sys
from bisect import insort
def main():
    data = [int(x) for x in sys.stdin.read().split()]
    count = {}
    order = []
    out = []
    for i in range(data[0]):
        t, k = data[1 + 2 * i], data[2 + 2 * i]
        if t not in count:
            count[t] = 0
            insort(order, t)
        count[t] += k
        queue = 0
        last = 0
        worst = 0
        for x in order:
            queue = max(0, queue - (x - last - 1))
            c = count[x]
            if c:
                worst = max(worst, queue + c - 1)
            queue = max(0, queue + c - 1)
            last = x
        out.append(worst)
    print(*out, sep="\n")
main()
