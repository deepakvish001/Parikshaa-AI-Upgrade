import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    b = data[2:]
    a = [0] * n

    def fill(i, top):
        if i == n:
            return all(sum(a[(s + j) % n] for j in range(k)) == b[s] for s in range(n))
        for v in range(top + 1):
            a[i] = v
            if i >= k - 1:
                if sum(a[i - k + 1:i + 1]) != b[i - k + 1]:
                    continue
            elif sum(a[:i + 1]) > b[0]:
                break
            if fill(i + 1, top):
                return True
        return False

    for top in range(max(b) + 1):
        if fill(0, top):
            print(top)
            print(*a)
            return
    print(-1)


main()
