A district essay contest gets `n` essays. The jury thinks that some were copied with a few words changed. Each essay is a list of **word numbers**; a word may be there more than once.

1. In an essay each word counts once, however often it is written.
2. A word that is in more than `common` essays says nothing. It is taken out of every essay.
3. Two essays are **alike** when, among the words that are left, the words they share are at least `num / den` of the words that at least one of them has. An essay with no words left is like no other essay.
4. Essays that are alike belong to one group, and so do essays joined by a chain of alike essays.

**Write `copied_essays(essays, num, den, common)`.** `essays` is a list of `n` 1-D whole number arrays, not all of one length. Return three whole numbers: the number of alike pairs, the number of groups with at least two essays, and the size of the largest such group, or 0 when there is none.

There can be so many essays that comparing each with each takes too long.
