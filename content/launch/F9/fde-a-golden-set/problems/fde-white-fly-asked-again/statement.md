Keep each different question once, and count how many times it was asked.

A crop advice line tests its AI helper on real questions from farmers. In the week of the white fly the same question came forty times, so forty marks would hang on one answer.

**Write `keep_one(questions)`.** Each question is a dict with `id`, `district` and `text`.

Two questions are the same when **both** of these hold:

- their `district` is equal;
- their texts have the same words in the same order.

To get the words, make the text small letters, turn each of the marks `. , ? ! : ; - /` into a **space**, and split at spaces. A question that has no words at all (such as `???`) is left out.

**Return** a list with one dict for each different question, in the order in which they first came:

- `id`: the `id` of the one that came first;
- `asked`: how many times it came in all.
