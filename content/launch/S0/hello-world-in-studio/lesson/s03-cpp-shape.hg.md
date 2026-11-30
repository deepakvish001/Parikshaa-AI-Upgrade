```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hello" << "\n";
    return 0;
}
```

Ise line-by-line padho:

- `#include <iostream>` input aur output ke auzaar (`cin` aur `cout`) laata hai. Iske bina `cout` anjaana shabd hai.
- `using namespace std;` aapko lamba naam `std::cout` ki jagah `cout` likhne deta hai.
- `int main() {` **shuruaat ki jagah** hai. Program braces `{ }` ke andar ki lines upar se neeche chalata hai.
- `cout << "Hello" << "\n";` chhaapta hai. `<<` har tukde ko kram se screen par bhejta hai. `"\n"` newline hai: ye line khatam karta hai.
- `return 0;` system ko batata hai ki program theek se khatam hua.
- `}` `main` ko band karta hai.

**Har statement semicolon `;` par khatam hota hai.** Jo lines block kholti ya band karti hain (`int main() {` aur `}`), unme nahi.
