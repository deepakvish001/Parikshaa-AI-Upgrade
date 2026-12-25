def main():
    m, q = map(int, input().split())
    slot = {}
    for _ in range(q):
        a = list(map(int, input().split()))
        if a[0] == 1:
            slot[a[1]] = a[2]
        elif a[0] == 2:
            slot.pop(a[1], None)
        elif a[1] != a[2] and a[1] in slot:
            slot[a[2]] = slot.pop(a[1])
        print(len(slot), sum(slot.values()))
    print("0 0")


main()
