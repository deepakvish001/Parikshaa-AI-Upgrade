import sys

out = []


def turns_for(x):
    # One turn leaves x - ceil(x / 2) = x // 2 marbles, so a pile lasts as many
    # turns as x has binary digits.
    return x.bit_length()


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    total = 0
    need = 0
    turn = 0
    first_one = 0
    letters = []
    for i in range(n):
        need = turns_for(a[i])
        total += need                                                          # viz: count
    # While any pile has 2 or more marbles, the largest pile has 2 or more, so no pile
    # is emptied. After turn total - n every pile holds exactly 1 marble, and the
    # leftmost rule empties them from pile 1 to pile n.
    first_one = total - n
    for i in range(n):
        turn = first_one + i + 1
        letters.append("A" if turn % 2 == 1 else "B")                          # viz: empty
    out.append(str(total))
    out.append("".join(letters))
    sys.stdout.write("\n".join(out) + "\n")


main()
