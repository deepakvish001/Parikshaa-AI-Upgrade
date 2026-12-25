import sys

def main():
    data = list(map(int, sys.stdin.read().split()))
    ready = []
    for i in range(data[0]):
        t, d, p = data[1 + 3 * i: 4 + 3 * i]
        count = 0
        free = t
        for r in ready:
            if r > t:
                count += 1
            if r > free:
                free = r
        if count <= p:
            ready.append(free + d)
            print(free + d)
        else:
            print(-1)

main()
