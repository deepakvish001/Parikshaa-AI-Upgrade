for _ in range(int(input())):
    words = input().split(" ")
    count = 0
    biggest = 0
    total = 0
    for i in range(1, len(words) - 1):
        value = int(words[i])
        count += 1
        total += value
        if value > biggest:
            biggest = value
    print(words[0], count, biggest, int(words[len(words) - 1]) - total)
