import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    gain = [0] + [int(x) for x in data[1:n + 1]]
    up = [0, 0] + [int(x) for x in data[n + 1:2 * n]]
    answer = []
    for v in range(1, n + 1):
        total, length, best_total, best_length = 0, 0, 0, 0
        at = v
        while at:
            total += gain[at]
            length += 1
            if best_length == 0 or total * best_length >= best_total * length:
                best_total, best_length = total, length
            at = up[at]
        answer.append(best_length)
    print(*answer)


main()
