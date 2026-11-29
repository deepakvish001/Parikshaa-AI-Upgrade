```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hello" << "\n";
    return 0;
}
```

Read it line by line:

- `#include <iostream>` brings in the tools for input and output (`cin` and `cout`). Without it, `cout` is an unknown word.
- `using namespace std;` lets you write `cout` instead of the long name `std::cout`.
- `int main() {` is the **starting point**. The program runs the lines inside the braces `{ }`, from top to bottom.
- `cout << "Hello" << "\n";` prints. `<<` sends each piece to the screen in order. `"\n"` is a newline: it ends the line.
- `return 0;` tells the system the program ended normally.
- `}` closes `main`.

**Every statement ends with a semicolon `;`.** Lines that open or close a block (`int main() {` and `}`) do not.
