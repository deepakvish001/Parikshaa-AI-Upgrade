import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, T = data[0], data[1]
    w = data[2::2]
    p = data[3::2]
    for C in range(max(w), sum(w) + 1):
        for mask in range(1 << (n - 1)):
            time, load, far, fits = 0, 0, 0, True
            for i in range(n):
                load += w[i]
                far = max(far, p[i])
                if load > C:
                    fits = False
                    break
                if i == n - 1 or mask >> i & 1:
                    time += 2 * far
                    load, far = 0, 0
            if fits and time <= T:
                print(C)
                return
    print(-1)


main()
