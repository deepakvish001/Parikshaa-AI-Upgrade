A merchant has `n` jars of oil at the oasis market. Jar `i` holds exactly `a_i` spoons of oil.

He sends the jars away with two caravans. Every jar goes with one of them, and each caravan gets **at least one jar**. Each caravan also gets one ladle, and the size of a ladle is a whole number of spoons. A ladle is right for a caravan if it can empty every jar of that caravan in full ladles, with nothing left in any jar.

A small ladle means slow work, so the merchant looks at the smaller of his two ladles. **Split the jars and choose the ladles so that the smaller ladle is as large as possible.** Print its size.

Write the function `bestLadles(n, a)` (in Python and C: `best_ladles`) that returns this size.
