import sys


def main():
    data = sys.stdin.read().split()
    L = int(data[0])
    g = int(data[1])
    posts = 0                            # viz: start
    for pos in range(0, L + 1, g):       # positions 0, g, 2g, ..., L
        posts += 1                       # viz: count
    print(posts)                         # viz: done


main()
