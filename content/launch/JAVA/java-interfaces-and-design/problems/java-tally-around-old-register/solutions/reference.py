import sys


def main():
    lines = sys.stdin.read().split("\n")
    m, q = map(int, lines[0].split())
    inside = set(lines[1].split())
    tries = 0
    for text in lines[2:2 + q]:
        w = text.split()
        if w[0] == "remove":
            result = "yes" if w[1] in inside else "no"
            inside.discard(w[1])
        else:
            offered = [w[1]] if w[0] == "add" else w[2:]
            before = len(inside)
            inside.update(offered)
            tries += len(offered)
            gained = len(inside) - before
            result = gained if w[0] == "many" else ("yes" if gained else "no")
        print(result, len(inside), tries, len(inside))


main()
