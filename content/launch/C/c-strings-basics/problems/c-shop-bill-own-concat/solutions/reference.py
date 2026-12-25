import sys


def main():
    words = sys.stdin.read().split()
    cap, q = int(words[0]), int(words[1])
    items = []
    for item in words[2:2 + q]:
        if len("+".join(items + [item])) <= cap:
            items.append(item)
            print(1)
        else:
            print(0)
    print("[" + "+".join(items) + "]")
    print("safe")


main()
