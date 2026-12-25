def trim(text):
    a, b = 0, len(text)
    while a < b and text[a] == " ":
        a += 1
    while b > a and text[b - 1] == " ":
        b -= 1
    return text[a:b]


for _ in range(int(input())):
    n = int(input())
    query = input().lower()
    found = []
    for _ in range(n):
        title = trim(input()[1:-1])
        low = title.lower()
        for i in range(len(low) - len(query) + 1):
            if low[i:i + len(query)] == query:
                found.append(title)
                break
    print(str(len(found)) + "|" + "".join(x + "|" for x in found))
