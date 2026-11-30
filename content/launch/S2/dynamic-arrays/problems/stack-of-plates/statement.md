In the hostel mess at Dehradun, clean plates are kept in one tall stack. Every plate has a number painted on its back. The helper puts a washed plate **on top** of the stack, and a student always takes the plate **from the top**.

You get `q` operations, in order:

- `push x`: plate `x` is put on top of the stack.
- `pop`: the top plate is taken. Print its number. If the stack is empty, print `EMPTY`.
- `top`: print the number of the top plate, without taking it. If the stack is empty, print `EMPTY`.
- `size`: print how many plates are in the stack now.

**Print one line for every `pop`, `top` and `size`, in order.**

Keep the stack in a `vector<long long>` (C++) or an `ArrayList<Long>` (Java), with the **top at the end** of the list. Write three functions: `pushPlate(s, x)`, `popPlate(s)` and `topPlate(s)`. `popPlate` and `topPlate` return the text to print: the plate number, or `EMPTY`. The program around them reads the operations, handles `size` and prints the lines. Never take a plate from an empty stack: check first.
