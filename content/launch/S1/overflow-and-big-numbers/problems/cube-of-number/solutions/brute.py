# Builds the cube by repeated adding: n layers, each with n rows of n blocks.
import sys

n = int(sys.stdin.read().split()[0])
layer = 0
for row in range(n):
    layer += n          # one layer has n rows of n blocks
cube = 0
for level in range(n):
    cube += layer       # n layers stacked up
print(cube)
