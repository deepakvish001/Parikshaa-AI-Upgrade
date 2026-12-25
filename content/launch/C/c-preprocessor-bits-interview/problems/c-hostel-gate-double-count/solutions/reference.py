def main():
    q = int(input())
    tickets = 0
    total_steps = 0
    for x in map(int, input().split()[:q]):
        tickets += 1
        if tickets > x:
            tickets += 1
            shown = tickets
        else:
            shown = x
        k = x % 50
        if k > 20:
            k += 1
            top = k
            k += 1
        else:
            k += 1
            top = 20
        total_steps += x.bit_length()
        print(shown, top, k, total_steps)


main()
