import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    letters = list(data[1].decode())
    # last[c] = the last position where letter c appears
    last = {}
    for i in range(n):
        last[letters[i]] = i
    sizes = []
    start = 0   # where the current part begins
    reach = 0   # the current part must go at least up to here
    for i in range(n):
        reach = max(reach, last[letters[i]])   # viz: reach
        if i == reach:
            # no letter of letters[start..i] appears after i: cut here
            sizes.append(reach - start + 1)   # viz: cut
            start = i + 1
    sys.stdout.write(str(len(sizes)) + "\n" + " ".join(map(str, sizes)) + "\n")


main()
