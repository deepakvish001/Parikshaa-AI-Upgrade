Desert explorers find their way by `K` stars. Each of `n` explorers kept a diary, and every page of a diary shows exactly one star. Diary `i` has `x_ij` pages that show star `j`. All pages are different things, even if they show the same star.

A museum ties the diaries together with threads. One thread joins two pages that show the **same star** and lie in two **different diaries**. A page may hold any number of threads, but the same two pages are never joined twice.

The museum uses exactly `n - 1` threads. Afterwards all the diaries must hold together: whichever diary you lift, all others hang on it, directly or through other diaries. Pages of one diary always hold together.

**Count the ways to choose the `n - 1` threads, modulo `1000000007`.** Two ways are different if some pair of pages is joined in one and not in the other.

Write the function `bindings(n, K, x)` (in Python and C: `bindings`) that returns this number.
