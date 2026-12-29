**Count the ways to choose `n - 1` threads so that all diaries hang together, modulo `1000000007`.** There are `n` diaries and `K` stars. Every page shows one star, and diary `i` has `x_ij` pages showing star `j`. All pages are different things.

A thread joins two pages that show the **same star** and lie in **different diaries**. A page may hold any number of threads, but the same two pages are never joined twice.

After placing exactly `n - 1` threads, lifting any diary must lift all others, directly or through other diaries. Pages of one diary always hold together. Two ways differ if some pair of pages is joined in one and not the other.

Write `bindings(n, K, x)` (in Python and C: `bindings`) that returns this number.
