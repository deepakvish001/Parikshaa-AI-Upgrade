At the school fest, Tara runs the word stall. She writes a word `s` on a paper strip. A visitor may cut out any letters they like; the letters that are left, still in their order, make a new word. For example, from `noon` you can keep the first `n` and both `o`s and get `noo`. These new words are the **subsequences** of `s`.

Tara wants a chart of **every different word** a visitor can make. A word must keep at least one letter, so the empty word does not count. If the same word can be made in several ways, it goes on the chart only once: from `aba`, keeping only the first `a` or only the last `a` gives the same word `a`.

**Print every different non-empty subsequence of `s`, one per line, in dictionary order. Then print how many there are.** Dictionary order compares two words letter by letter; when one word is the start of the other, the shorter one comes first. So `a` comes before `ab`, and `ab` comes before `b`.

Write it as a recursive function `collectSubsequences(s, i, cur, found)` (in Python and C: `collect_subsequences`). Letters `0` to `i − 1` are already decided and `cur` holds the ones kept, in order. The function skips letter `i`, then keeps it, and when `i = |s|` it adds the word in `cur` to `found` if it is not empty. Make `found` a set, so that each word is kept once, and sort it before you print.
