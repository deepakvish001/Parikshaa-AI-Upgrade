import sys

sys.setrecursionlimit(10000)


def main():
    v = list(map(int, sys.stdin.read().split()))
    w, n = v[0], v[1]
    a = v[2:2 + n]
    m = v[2 + n]
    b = v[3 + n:]
    owner = [-1] * m

    def place(i, seen):
        for j in range(m):
            if j not in seen and 0 <= b[j] - a[i] <= w:
                seen.add(j)
                if owner[j] < 0 or place(owner[j], seen):
                    owner[j] = i
                    return True
        return False

    print(sum(place(i, set()) for i in range(n)))


main()
