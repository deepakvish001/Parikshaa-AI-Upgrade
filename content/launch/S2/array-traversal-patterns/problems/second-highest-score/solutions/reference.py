import sys

LOW = -(10**18)  # smaller than every possible score, like LLONG_MIN in C++


def second_highest(a):
    # One walk, two variables: first = the largest so far,
    # second = the largest value STRICTLY smaller than first.
    first = LOW
    second = LOW
    for i in range(len(a)):
        x = a[i]  # viz: look
        if x > first:
            second = first
            first = x  # viz: new-first
        elif x < first and x > second:
            second = x  # viz: new-second
    if second == LOW:
        return None  # viz: none
    return second


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        answer = second_highest(a)
        out.append("NONE" if answer is None else str(answer))
    sys.stdout.write("\n".join(out) + "\n")


main()
