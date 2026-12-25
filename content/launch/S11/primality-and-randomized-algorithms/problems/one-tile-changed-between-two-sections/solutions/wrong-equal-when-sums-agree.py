import sys
import random

TOP = 100000


def changed_tiles(colour, queries):
    # queries is a list of (a, b, length). Return a list of pairs.
    weight = [random.getrandbits(48) for _ in range(TOP + 1)]
    one, two, mix = [0], [0], [0]
    for c in colour:
        one.append(one[-1] + c)
        two.append(two[-1] + c * c)
        mix.append(mix[-1] + weight[c])
    answers = []
    for a, b, length in queries:
        i, j = a - 1, b - 1
        diff = (mix[i + length] - mix[i]) - (mix[j + length] - mix[j])
        d1 = (one[i + length] - one[i]) - (one[j + length] - one[j])
        d2 = (two[i + length] - two[i]) - (two[j + length] - two[j])
        answer = (0, 0) if d1 == 0 and d2 == 0 else (-1, -1)
        if diff != 0 and d1 != 0 and d2 % d1 == 0:
            total = d2 // d1
            x, y = (total + d1) // 2, (total - d1) // 2
            if (total + d1) % 2 == 0 and 1 <= x <= TOP and 1 <= y <= TOP and diff == weight[x] - weight[y]:
                answer = (x, y)
        answers.append(answer)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    colour = data[2:2 + n]
    rest = data[2 + n:]
    queries = [tuple(rest[3 * k:3 * k + 3]) for k in range(q)]
    for x, y in changed_tiles(colour, queries):
        print(x, y)


main()
