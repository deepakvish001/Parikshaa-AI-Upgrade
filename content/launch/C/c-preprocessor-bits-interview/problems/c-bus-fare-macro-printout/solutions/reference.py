def half_down_to_zero(v):
    q = abs(v) // 2
    return q if v >= 0 else -q


def main():
    a, b, c = map(int, input().split())
    first = (100 - a) + b
    second = a + (b * a) + b
    third = a + half_down_to_zero(b)
    fourth = a + (b * c)
    if (10 + a) > b:
        fifth = a
    else:
        fifth = b
    print(first, second, third, fourth, fifth)


main()
