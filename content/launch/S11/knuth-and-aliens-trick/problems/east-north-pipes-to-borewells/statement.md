A pump is at `(0, 0)` and there are `n` tanks, tank `i` at `(x[i], y[i])`. Going through the list, `x` gets strictly larger and `y` strictly smaller.

Water must reach every tank through straight pipe pieces. A piece runs **only towards the east** (`x` grows) **or only towards the north** (`y` grows). A pipe may split into two at any point, and both then carry water. Pipe used by several tanks is paid only once.

**Find the smallest total length of pipe that brings water to all tanks.**

Write the function `leastPipe(n, x, y)` (in Python and C: `least_pipe`) that returns it.
