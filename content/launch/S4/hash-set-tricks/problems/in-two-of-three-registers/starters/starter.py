import sys


def main():
    data = sys.stdin.buffer.read().split()
    pos = 0
    regs = []
    for _ in range(3):
        k = int(data[pos])
        pos += 1
        regs.append([int(x) for x in data[pos:pos + k]])
        pos += k
    ans = []
    # TODO: the different ids that appear in at least 2 of the 3 registers, in increasing order
    print(len(ans))
    if ans:
        print(" ".join(map(str, ans)))


main()
