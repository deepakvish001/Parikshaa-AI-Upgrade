A cab app's chat helper answers a test very well. But some test questions may have been in the pages it was trained on. Then the score shows memory, not skill.

All text is given as word numbers, in one long row:

- `text`: the words of all training pages, one page after another; `page`: the page of each word, never falling;
- `asks`: the words of all questions, one after another; `owner`: the question of each word, `0, 0, ..., 1, 1, ...`;
- `right`: for each question 1 if the helper answered it well, else 0.

A **run** is `n` words standing side by side inside **one** question. The run is **known** if the same `n` words, in the same order, stand side by side inside **one** page. A word of a question is **covered** if it lies in at least one known run. The share of a question is

$$\text{share} = \frac{\text{covered words}}{\text{all words of the question}}$$

A question with fewer than `n` words has no run, so its share is 0. A question is **dirty** when its share is at least `line` percent, else it is clean. Test this in whole numbers, `100 · covered ≥ line · all words`, so that a share equal to the line always counts.

**Write `seen_before(text, page, asks, owner, right, n, line)`.** Return the array of shares, then the part of the **clean** questions that was answered well, then the same for the **dirty** ones. For a group with no question return `-1`. Do not change the inputs.
