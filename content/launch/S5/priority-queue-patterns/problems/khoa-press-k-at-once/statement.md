Gopal ji makes pedas in Mathura. Every morning he has `n` lumps of khoa, and lump `i` weighs `w[i]` grams. Before he can shape pedas, all the lumps must be pressed into **one** block.

His wooden press can take **at least 2 and at most `k` lumps** at a time and squeezes them into one lump. The effort of one press is the **total weight** of the lumps that go in. A pressed lump can go back into the press later with other lumps.

Gopal ji wants to save his arms. **Print the smallest total effort needed to press all `n` lumps into one block.** If there is only one lump, no press is needed and the effort is 0.

Write the function `minPressCost(w, k)` (in Python and C: `min_press_cost`), which returns that total.

Heavy lumps can be pressed many times, so the total can pass `2147483647`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
