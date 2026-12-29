A signal `s` of small English letters is given. A **pattern** is any non-empty block of neighbouring letters of `s`.

A pattern is trusted only if it can be found in `s` **three times, and no two of these three copies share a position**.

**Count the different trusted patterns.** Two patterns are different when their letters differ; where they stand does not matter.

Write the function `cleanPatterns(s)` (in Python and C: `clean_patterns`) that returns this count.
