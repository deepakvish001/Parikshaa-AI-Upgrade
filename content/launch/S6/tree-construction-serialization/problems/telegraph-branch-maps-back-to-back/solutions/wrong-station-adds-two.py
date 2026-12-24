import sys


def read_maps(signal):
    # Return (complete maps, zeros still needed).
    maps = 0
    need = 0
    for i, x in enumerate(signal):
        if need == 0:
            need = 1
        need += 2 if x > 0 else -1  # viz: read
        if need == 0:
            maps += 1
    return maps, need


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(*read_maps(data[1:]))


main()
