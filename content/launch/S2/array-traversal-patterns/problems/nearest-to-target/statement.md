At a robotics meet in Bengaluru, every team sends a robot down a long straight rail. The robot must stop as close as it can to a target mark. A sensor writes down where each robot stopped, in micrometres from the start line. A negative number means the robot rolled back behind the start line. The target mark `t` can be negative too.

The **gap** of a robot is how far it stopped from the target: `|a[i] - t|`. The robot with the smallest gap wins. If two robots have the same gap, one before the mark and one after it, the judges pick the **smaller** position.

**Print the position of the winning robot.**

Write the function `nearestToTarget(a, t)`. It gets the array `a` of stop positions and the target `t`, and returns the value of `a` closest to `t`, the smaller value on a tie. If several robots stopped at the very same winning position, that position is the answer. The program around it reads the input and prints the number your function returns.

There is always at least 1 robot. Every position and the target fit in a 32-bit `int`, but a gap does not: from `-2000000000` to `2000000000` is `4000000000`.
