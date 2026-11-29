import sys


def join_with_commas(values):
    # Put ", " before every value except the first one, so nothing comes after the last.
    r = ""
    for i in range(len(values)):
        if i > 0:
            r += ", "
        r += str(values[i])  # viz: add
    return r


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    values = [int(x) for x in data[1:1 + n]]
    out = []
    answer = join_with_commas(values)
    out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
