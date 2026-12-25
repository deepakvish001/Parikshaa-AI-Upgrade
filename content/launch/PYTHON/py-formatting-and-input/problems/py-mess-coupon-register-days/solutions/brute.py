day = 0
everything = 0
while True:
    try:
        text = input()
    except EOFError:
        break
    count = 0
    total = 0
    for word in text.split():
        count += 1
        total += int(word)
    print(count, total)
    day += 1
    everything += total
print(day, everything)
