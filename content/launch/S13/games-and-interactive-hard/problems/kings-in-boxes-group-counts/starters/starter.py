import sys


hidden = ""
asked = 0


def ask(group):
    global asked
    asked += 1
    if asked > 256:
        print("Too many questions")
        sys.exit(0)
    return sum(1 for box in set(group) if hidden[box - 1] == "1")


def find_kings(n):
    # Return a string of n characters, 1 for a king. Call ask(list of box numbers) at most 256 times.
    # TODO: your code here
    return "0" * n


def main():
    global hidden
    data = sys.stdin.read().split()
    hidden = data[1]
    print(find_kings(int(data[0])))


main()
