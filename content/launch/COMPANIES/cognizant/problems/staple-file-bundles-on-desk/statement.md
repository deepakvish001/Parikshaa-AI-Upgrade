Files reach the desk of a clerk in a tehsil office one at a time. File `i` has `p[i]` pages. The clerk keeps a single pile of bundles and follows one rule without fail.

1. He puts the new file on **top** of the pile as a bundle of its own.
2. Then he looks at the two bundles on top. If the **lower** one has **at most as many pages** as the upper one, and together they have **at most `c` pages** (what his stapler can pierce), he staples them into one bundle.
3. After stapling he repeats step 2 with the new top. He stops when step 2 is not allowed, or only one bundle is left.

Only then does the next file arrive.

**Find the pile after the last file: the pages of each bundle from bottom to top.**

Write the function `finalPile(c, p)` (in Python and C: `final_pile`) that returns this list.
