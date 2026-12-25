import sys


def merge_gates(main_gate, side_gate, a, b):
    # TODO: your code here
    return []


def main():
    lines = sys.stdin.read().split("\n")
    a, b = map(int, lines[0].split())
    main_gate = iter([int(x) for x in lines[1].split()[1:]])
    side_gate = iter([int(x) for x in lines[2].split()[1:]])
    out = merge_gates(main_gate, side_gate, a, b)
    print(" ".join(map(str, out)) if out else "-")


main()
