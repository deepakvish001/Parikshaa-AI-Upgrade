import sys


def main():
    data = sys.stdin.read().split()
    bench1, bench2 = int(data[0]), int(data[1])   # viz: read
    temp = bench1                                  # viz: save
    bench1 = bench2                                # viz: move
    bench2 = temp                                  # viz: restore
    print(bench1, bench2)                          # viz: print


main()
