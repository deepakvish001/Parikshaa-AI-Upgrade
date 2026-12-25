def pad(text, width, fill, where):
    left = right = 0
    while len(text) + left + right < width:
        if where == "left":
            right += 1
        elif where == "right":
            left += 1
        elif right <= left:
            right += 1
        else:
            left += 1
    return fill * left + text + fill * right


for _ in range(int(input())):
    room, dish, rate = input().split()
    print("|" + pad(room, 7, "*", "mid") + "|" + pad(dish, 12, ".", "left") + "|" + pad(rate, 6, " ", "right") + "|")
