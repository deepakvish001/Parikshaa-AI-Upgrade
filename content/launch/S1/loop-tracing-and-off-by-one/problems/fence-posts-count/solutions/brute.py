# Walks the fence one metre at a time, from metre 0 to metre L, and checks every metre:
# a post stands there when the metre is a multiple of g. Slower (L + 1 checks), but very literal.
import sys

data = sys.stdin.read().split()
L = int(data[0])
g = int(data[1])
posts = 0
metre = 0
while metre <= L:
    if metre % g == 0:
        posts += 1
    metre += 1
print(posts)
