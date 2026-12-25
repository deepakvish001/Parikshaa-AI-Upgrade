import sys


def main():
    data = sys.stdin.read().split()
    m, q = int(data[0]), int(data[1])
    values = [int(x) for x in data[2:2 + m]]
    stock = [0] * m
    i = 2 + m
    for _ in range(q):
        if data[i] == "in":
            stock = [stock[j] + int(data[i + 1 + j]) for j in range(m)]
            i += 1 + m
        else:
            rest = int(data[i + 1])
            i += 2
            left = list(stock)
            given = [0] * m
            for j in reversed(range(m)):
                while left[j] > 0 and rest >= values[j]:
                    left[j] -= 1
                    given[j] += 1
                    rest -= values[j]
            if rest == 0:
                stock = left
                print(*given)
            else:
                print(-1)


main()
