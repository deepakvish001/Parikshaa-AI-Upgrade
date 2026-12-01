import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()   # s[0..n-1], each 'R', 'G' or 'B'
    ans = 0
    # TODO: count the pieces that hold all 3 colours
    print(ans)


main()
