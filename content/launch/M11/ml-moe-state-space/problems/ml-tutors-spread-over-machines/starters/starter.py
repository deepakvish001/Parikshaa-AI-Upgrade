import sys


def tutor_bill(d, h, layers, experts, k, shared, width, machines, tokens, memory):
    pass


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for c in range(data[0]):
        answer = tutor_bill(*data[1 + 10 * c:11 + 10 * c])
        print(" ".join(str(v) for v in answer))


main()
