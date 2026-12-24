def walk(left, last):
    if left == 0:
        return 1
    total = 0
    for dish in ("rice", "roti", "poha"):
        if not (dish == "rice" and last == "rice"):
            total += walk(left - 1, dish)
    return total


print(walk(int(input()), "") % 1000000007)
