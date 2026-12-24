import sys


def main():
    data = sys.stdin.read().split()
    listed = set()
    for i in range(1, len(data), 2):
        op, t = data[i], int(data[i + 1])
        if op == "add":
            listed.add(t)
        elif op == "cancel":
            listed.discard(t)
        else:
            later = [x for x in listed if x >= t]
            if later:
                print(min(later))
            else:
                print(min(listed) if listed else -1)


main()
