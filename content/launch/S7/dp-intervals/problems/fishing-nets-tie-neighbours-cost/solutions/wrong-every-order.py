import sys


def best(nets):
    if len(nets) == 1:
        return 0
    answer = None
    for i in range(len(nets) - 1):
        joined = nets[i] + nets[i + 1]
        value = joined + best(nets[:i] + [joined] + nets[i + 2:])
        if answer is None or value < answer:
            answer = value
    return answer


def main():
    data = sys.stdin.read().split()
    print(best([int(x) for x in data[1:]]))


main()
