import sys
w, low, high, rain = map(int, sys.stdin.read().split())
enough = w >= low  # viz: lo
gentle = w <= high  # viz: hi
dry = rain == 0  # viz: wet
answer = "YES" if enough and gentle and dry else "NO"  # viz: ans
print(answer)
