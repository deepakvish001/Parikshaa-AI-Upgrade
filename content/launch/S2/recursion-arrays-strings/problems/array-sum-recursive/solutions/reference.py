import sys

sys.setrecursionlimit(20000)


def sum_from(a, i):
    # Base case: i == len(a) means nothing is left, and an empty part adds 0.
    if i == len(a):
        return 0  # viz: base
    # Leap of faith: sum_from(a, i + 1) is the total of a[i + 1 ..]. Add a[i] to it.
    rest = sum_from(a, i + 1)  # viz: back
    return a[i] + rest


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    out = []
    answer = sum_from(a, 0)
    out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
