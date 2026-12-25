A hostel warden paints a board for each wing. The rooms start at number `first`, go up in steps of `step`, and no room has a number bigger than `last`.

**Write `room_numbers(first, last, step)`.** It returns a one-dimensional NumPy array of dtype `int64` with the numbers `first`, `first + step`, `first + 2 * step`, ... that are not bigger than `last`. If `last` itself is one of these numbers, it must be in the array. If `first` is bigger than `last`, the array is empty.

The program around your function reads the cases and prints, for each, how many rooms there are and then the numbers.
