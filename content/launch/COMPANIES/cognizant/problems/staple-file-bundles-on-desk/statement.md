Simulate a pile of bundles in which the top two are stapled together when a rule allows it. Files arrive one at a time, and file `i` has `p[i]` pages.

1. Put the new file on **top** of the pile as a bundle of its own.
2. Look at the two bundles on top. If the **lower** one has **at most as many pages** as the upper one, and together they have **at most `c` pages**, staple them into one bundle.
3. After stapling, repeat step 2 with the new top. Stop when step 2 is not allowed, or only one bundle is left.

Only then does the next file arrive.

**Find the pile after the last file: the pages of each bundle from bottom to top.**

Write the function `finalPile(c, p)` (in Python and C: `final_pile`) that returns this list.
