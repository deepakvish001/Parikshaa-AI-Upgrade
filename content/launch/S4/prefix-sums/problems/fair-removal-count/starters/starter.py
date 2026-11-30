import sys


def solve(data):
    # TODO: data is every token of the input: n, then the n weights.
    # Return the number of boxes whose removal makes the loading fair.
    return None


def main():
    data = sys.stdin.buffer.read().split()
    answer = solve(data)
    if answer is not None:
        print(answer)


main()
