At a toll plaza near Vadodara, a camera reads every vehicle that passes and writes down its code, a whole number. The readings are kept in the order they were taken: reading 1 is the earliest, reading `n` is the latest. A vehicle that passes many times appears many times.

The traffic officers have `q` questions. Each question is a vehicle code `x`. **For each code, when was it seen last? Print the position of the last reading equal to `x`, or `-1` if the camera never read it.**

Write the function `lastPosition(a, x)`. It gets the array `a` of readings and one code `x`, and returns the 1-based position of the last reading equal to `x`, or `-1`. The program around it reads the input, calls your function once for each question and prints each answer on its own line.

Positions count from 1: the first reading is position 1.
