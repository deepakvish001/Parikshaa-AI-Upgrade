A recruitment desk sends site engineers to builders. A client asks "Has she led a team?", and the AI answers from the resume and shows a quote with its page. Once the answer "yes" was right, but the quote was about her referee. "If my client reads that line, he trusts nothing more from us," says Yusuf, who runs the desk.

**Write `check_quotes(pages, questions)`.** `pages` is the resume as a list of texts, page 1 first. Every question is a dict with:

- `id`.
- `key`: `answer`, a text, and `pages`, the numbers of the pages where the fact really stands.
- `reply`: `answer`, `quote` (a text or `None`) and `page` (a number or `None`).

Compare texts in small letters, with one space wherever there are spaces, tabs or line breaks, and none at the ends. A quote **stands on** a page when its words are there one after another as **whole words**: `a team of 1` does not stand in `a team of 12 people`. Words are what lies between spaces; signs belong to them.

Give each question the first of these that is true:

1. `wrong answer`: the two answers differ.
2. `no quote`: the quote is `None` or has fewer than 3 words.
3. `made up`: the quote stands on no page of the resume.
4. `wrong place`: it stands only on pages that are not in the `pages` of `key`.
5. `wrong page number`: it stands on a page of `key`, but not on the page that the reply names, or that page is not in `key`.
6. `good`: all others.

Return a dict with `verdicts`, from each id **as a text** to its verdict, `answers_right`, the number of questions with a right answer, and `can_be_shown`, the number of `good` ones.
