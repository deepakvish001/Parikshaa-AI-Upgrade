import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, t, v = data[0], data[1], data[2:]

    def go(start, left, chosen):
        if left == 0:
            return chosen
        for i in range(start, n):
            if v[i] <= left:
                found = go(i + 1, left - v[i], chosen + [i + 1])
                if found:
                    return found
        return None

    found = go(0, t, [])
    if found:
        print(len(found))
        print(*found)
    else:
        print(-1)


main()
