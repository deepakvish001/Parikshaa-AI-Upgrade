Many A problems print YES or NO, or "any valid answer, or -1 if there is none". Both have 2 halves:

1. **Find the condition.** When is it impossible? An invariant (parity, the sum, a count) or a size limit usually says.
2. **Build the answer when it exists.** "Print any valid answer" is a gift: choose the simplest one.

Example: print an order of 1 to n where no number stands at its own place (p[i] ≠ i). Shift by 1: 2, 3, ..., n, 1. Every number moved, so this works for every n ≥ 2. For n = 1 the only order is "1", so print -1.

Simple shapes build many answers: all equal, sorted, reversed, 0 and 1 alternating. Check the construction against every rule before you submit. Print exactly the words asked for; not every judge accepts "Yes" for "YES".

**The first question to ask yourself:** "What is the simplest answer that could work, and when is there none?"
