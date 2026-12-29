A crop advice line wants to test its new AI helper on 200 real questions from farmers. Meera, who runs the line, sends an export. In the week of the white fly the same question came forty times, so forty of the 200 marks would hang on one answer.

**Write `keep_one(questions)`.** Each question is a dict with `id`, `district` and `text`. Return the questions that stay, one for each different question.

Two questions are the same when **both** of these hold:

- their `district` is equal, because the advice depends on the district;
- their texts have the same words in the same order. To get the words, make the text small letters, turn each of the marks `. , ? ! : ; - /` into a **space**, and split at spaces.

For each different question return a dict with `id`, the `id` of the one that came first, and `asked`, how many times it came in all. Keep the order in which the questions first came. A question that has no words at all (a farmer who sent only `???`) is left out.
