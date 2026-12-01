import sys


def longest_run(w):
    # Return the letter of the longest run of one letter in w, a space, and the run's length,
    # like "f 2". If two runs are equally long, use the one that comes first.
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        out.append(longest_run(data[1 + k]))
    sys.stdout.write("\n".join(out) + "\n")


main()
