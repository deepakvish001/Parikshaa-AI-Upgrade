In the physics lab, Tanvi's group grows a culture of bacteria that multiplies by `b` every hour. After `e` hours there are `b^e` times as many. The numbers get huge, so the lab notebook keeps only **`b^e` modulo `998244353`** (the remainder after dividing by `998244353`, a prime).

`e` can be as large as `10^18`, so multiplying `b` by itself `e` times is far too slow, and a recursion that goes down one step at a time would be `10^18` calls deep. Use **fast power**:

- `fastPow(b, 0) = 1` (the base case).
- Otherwise, find `half = fastPow(b, e / 2)` **once**, and return `half · half`, times one more `b` if `e` is odd.
- Take `% 998244353` after every product, using 64-bit numbers (`long long` in C++, `long` in Java, `BigInt` in JavaScript).

Tanvi also wants to know **how deep the recursion went**: the number of frames on the stack at the deepest point. Since `fastPow` calls itself only once, this is the number of calls, and the last call, with `e = 0`, counts too. For `e = 0` the depth is 1.

You get `t` questions. For each `b` and `e`, **print `b^e % 998244353` and the depth**, separated by one space. `0^0` counts as 1.

The depth is at most 61, because `10^18` has 60 binary digits.
