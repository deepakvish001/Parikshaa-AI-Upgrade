def main():
    order = list(input().strip())
    left = {"N": order.count("N"), "T": order.count("T")}
    i = 0
    while left["N"] and left["T"]:
        me = order[i]
        j = (i + 1) % len(order)
        while order[j] == me:
            j = (j + 1) % len(order)
        left[order[j]] -= 1
        del order[j]
        if j < i:
            i -= 1
        i = (i + 1) % len(order)
    print("Neem" if left["N"] else "Teak")


main()
