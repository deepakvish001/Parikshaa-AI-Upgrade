import sys


def tutor_bill(d, h, layers, experts, k, shared, width, machines, tokens, memory):
    tutor = 2 * d * h + d + h
    copied = shared + layers * d * experts
    total = copied + layers * experts * tutor
    active = copied + layers * k * tutor
    most = (experts + machines - 1) // machines
    fullest = width * (copied + layers * most * tutor)
    visits = tokens * k * (machines - 1)
    sent = 2 * d * width * layers * visits
    room = (memory - width * copied) // (width * layers * tutor)
    free = memory - width * copied
    fewest = 0 if room < 1 else (width * layers * experts * tutor + free - 1) // free
    return total, active, fullest, sent, fewest


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for c in range(data[0]):
        answer = tutor_bill(*data[1 + 10 * c:11 + 10 * c])
        print(" ".join(str(v) for v in answer))


main()
