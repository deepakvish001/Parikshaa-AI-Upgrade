def main():
    red, blue, q = map(int, input().split())
    score = [red, blue]
    lost = [0, 0]
    for _ in range(q):
        b, order, x = map(int, input().split())
        i = b - 1
        if order == 1:
            lost[i] += max(0, score[i] + x - 100)
            score[i] = min(100, score[i] + x)
        else:
            score[i] = max(0, score[i] - x)
        print(score[i])
    print(lost[0], lost[1])


main()
