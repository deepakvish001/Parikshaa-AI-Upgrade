import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                        # viz: read
    benches = (n + 3 - 1) // 3              # viz: benches
    rooms = (benches + 20 - 1) // 20        # viz: rooms
    print(benches)
    print(rooms)                            # viz: print


main()
