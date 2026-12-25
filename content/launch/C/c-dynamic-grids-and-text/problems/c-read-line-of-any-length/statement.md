The school types its sports day commentary line by line. A line may be empty, a few letters or **up to 100000 characters** long.

**Write `char *read_line(void)`.** It reads the next line from standard input and returns it as a string in a block got from `malloc` or `realloc`, without the newline. When no input is left at all, it returns `NULL`. Grow the block as the line grows.

The program around it is written for you. It reads lines until a line that is only `.`, keeps the previous line while it reads the next one, and frees every block you return.
