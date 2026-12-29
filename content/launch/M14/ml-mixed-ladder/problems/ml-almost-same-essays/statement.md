Find essays that share most of their words, and group them.

**Write `copied_essays(essays, num, den, common)`.** `essays` is a list of `n` 1-D whole-number arrays of **word numbers**, of different lengths.

1. In an essay each word counts once, however often written.
2. A word in more than `common` essays is removed from every essay.
3. Two essays are **alike** when the words they share are at least `num / den` of the words that at least one has. An essay with no words left is like no other.
4. Alike essays, and essays joined by a chain of alike ones, form one group.

**Return three whole numbers:** the number of alike pairs, the number of groups with at least two essays, and the size of the largest such group (0 if none).

There can be so many essays that comparing each with each takes too long.
