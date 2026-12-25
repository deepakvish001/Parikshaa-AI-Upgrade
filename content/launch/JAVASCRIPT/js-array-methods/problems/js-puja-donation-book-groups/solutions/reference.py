import sys


def main():
    import sys
    data = sys.stdin.read().split()
    groups = {}
    for i in range(int(data[0])):
        label = data[1 + 2 * i]
        groups.setdefault(label, []).append(int(data[2 + 2 * i]))
    print(len(groups))
    for label, amounts in groups.items():
        print(label, sum(amounts), *amounts)
main()
