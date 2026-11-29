At a test centre near Sriharikota, engineers shake a rocket part on a test rig. A sensor writes down the part's position every second, in micrometres from a zero mark. A positive number is above the mark, and a negative number is below it.

A **jump** is the change between two readings next to each other. A jump up and a jump down of the same size are equally big: from `500` to `-300` is a jump of `800`, and so is from `-300` to `500`.

**What is the biggest jump between two neighbouring readings?**

Write the function `biggestJump(a)`. It gets the array `a` of readings and returns the biggest value of `|a[i] - a[i - 1]|`. The program around it reads the input and prints the number your function returns.

There are always at least 2 readings. Every reading fits in a 32-bit `int`, but a jump does not: from `-2000000000` to `2000000000` is a jump of `4000000000`. If all the readings are equal, the answer is 0.
