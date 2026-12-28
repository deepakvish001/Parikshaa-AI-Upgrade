import sys


def parameters(d, c, depth, bias, h):
    sizes = [d] + [h] * depth + [c]
    total = 0
    for p, q in zip(sizes, sizes[1:]):
        total += p * q
        if bias == 1:
            total += q
    return total


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    for i in range(data[0]):
        d, c, depth, bias, budget = data[1 + 5 * i:6 + 5 * i]
        h, left = 0, budget
        while True:
            need = parameters(d, c, depth, bias, h + 1)
            if need > budget:
                break
            h, left = h + 1, budget - need
        print(h, left)


main()
