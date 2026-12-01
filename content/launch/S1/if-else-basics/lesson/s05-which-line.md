With decisions, a dry run has one more column: **which path was taken**. Take Example 3 with three inputs:

| Input marks | `marks >= 33` | Block that runs | Output |
|---|---|---|---|
| 72 | true | if | `Pass` |
| 33 | true | if | `Pass` |
| 32 | false | else | `Fail` |

Always test **three** inputs: one clearly on each side and **one exactly on the boundary**. The boundary is where `>` against `>=` changes the answer.

**Comparing words.** Example 4 checks whether a word is `chai`. In C++, `string` values compare with `==`. In Java, compare `String` values with `word.equals("chai")`. Java's `==` on strings asks a different question (whether they are the very same object in memory), which you will meet in S2; for now, **always use `equals` for Java strings**.
