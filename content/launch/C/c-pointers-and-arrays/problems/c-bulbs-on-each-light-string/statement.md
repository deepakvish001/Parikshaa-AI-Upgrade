**Write the function `long long stringTotal(const int *bulbs, int count)`.** It returns the sum of the `count` numbers that start at `bulbs`: the watts of the bulbs on one light string. If `count` is 0 it returns 0.

The program around it is written for you. It loads each of `t` strings into one big array, which also holds other numbers after the string, and calls your function. Inside your function `bulbs` is only a pointer: the length of the string is in `count` and nowhere else.
