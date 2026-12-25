A farm has one pump at the point `(0, 0)` and `n` borewell tanks. Tank `i` is at `(x[i], y[i])`. The tanks lie along a slope: going through the list, `x` gets strictly larger and `y` gets strictly smaller.

Water must go from the pump to every tank through straight pipe pieces. A piece runs **only towards the east** (`x` grows) **or only towards the north** (`y` grows). A pipe may split into two pipes at any point, and both then carry water. Pipe used by several tanks is paid for only once.

**Find the smallest total length of pipe that brings water to all tanks.**

Write the function `leastPipe(n, x, y)` (in Python and C: `least_pipe`) that returns it.
