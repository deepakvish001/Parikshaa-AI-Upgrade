import sys


def main():
    data = sys.stdin.read().split()
    m, n, q = int(data[0]), int(data[1]), int(data[2])
    p = [int(x) - 1 for x in data[3:3 + n]]
    for c in range(q):
        i, y = int(data[3 + n + 2 * c]), int(data[4 + n + 2 * c])
        p[i - 1] = y - 1
        for k in range(m):
            owner = [-1] * m

            def place(j, seen):
                for t in range(k + 1):
                    bay = (p[j] + t) % m
                    if bay not in seen:
                        seen.add(bay)
                        if owner[bay] < 0 or place(owner[bay], seen):
                            owner[bay] = j
                            return True
                return False

            if all(place(j, set()) for j in range(n)):
                print(k)
                break


main()
