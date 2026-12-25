import sys


def best_without(n, W, width, fee):
    order = sorted(range(n), key=lambda i: -fee[i] / width[i])
    answers = []
    for skip in range(n):
        left, total = W, 0
        for i in order:
            if i != skip and width[i] <= left:
                left -= width[i]
                total += fee[i]
        answers.append(total)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*best_without(data[0], data[1], data[2::2], data[3::2]))


main()
