import sys


def main():
    data = sys.stdin.read().split()
    nets = [int(x) for x in data[1:]]
    work = 0
    while len(nets) > 1:
        i = min(range(len(nets) - 1), key=lambda k: nets[k] + nets[k + 1])
        joined = nets[i] + nets[i + 1]
        work += joined
        nets[i:i + 2] = [joined]
    print(work)


main()
