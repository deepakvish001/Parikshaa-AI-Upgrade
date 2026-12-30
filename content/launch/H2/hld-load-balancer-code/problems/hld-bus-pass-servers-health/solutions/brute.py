def is_in(history, n, m):
    """Cut the history at each change: look for n bad ones in a row, then for m good ones, and so on."""
    inside = True
    while True:
        end = history.find("b" * n if inside else "g" * m)
        if end < 0:
            return inside
        history = history[end + (n if inside else m):]
        inside = not inside


q = int(input())
n, m, *names = input().split()
n, m = int(n), int(m)
history = {name: "" for name in names}
order = list(names)
for _ in range(q - 1):
    word = input().split()
    if word[0] == "pass":
        well = [name for name in order if is_in(history[name], n, m)]
        name = (well or order)[0]
        print(name)
        cut = order.index(name) + 1
        order = order[cut:] + order[:cut]
    else:
        history[word[1]] += word[0][0]
