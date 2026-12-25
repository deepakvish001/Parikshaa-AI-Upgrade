import sys


def fewest_pipes(a, b):
    pipes = 0
    while a != b:
        if a // 2 == b // 2:
            return pipes + 1
        if a > b:
            a //= 2
        else:
            b //= 2
        pipes += 1
    return pipes


def main():
    data = sys.stdin.read().split()
    answers = []
    for k in range(int(data[0])):
        answers.append(fewest_pipes(int(data[1 + 2 * k]), int(data[2 + 2 * k])))  # viz: ask
    print("\n".join(map(str, answers)))


main()
