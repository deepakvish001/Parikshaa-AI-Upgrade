import sys


def main():
    data = sys.stdin.read().split("\n")
    q = int(data[0])
    seps = {"comma": ",", "dash": " - ", "arrow": "->", "bar": "|", "none": ""}
    for i in range(1, q + 1):
        p = data[i].split()
        items = p[2:]
        sys.stdout.write("%d:%d [%s\n]\n" % (i, len(items), seps[p[1]].join(items)))


main()
