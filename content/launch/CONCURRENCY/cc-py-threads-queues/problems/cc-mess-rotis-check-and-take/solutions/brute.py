data = list(map(int, __import__("sys").stdin.read().split()))
left = data[0]
for i in range(data[1]):
    want = data[2 + i]
    if want > left:
        print("no")
    else:
        print("yes")
        left = left - want
print(left)
