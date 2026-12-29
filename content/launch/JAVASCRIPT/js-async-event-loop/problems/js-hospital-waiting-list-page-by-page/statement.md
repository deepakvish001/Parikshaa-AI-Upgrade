**Write `async function* waitingList(getPage)`**, which yields patient names from a paged list. `getPage(i)` returns a promise of `{ names, more }`: the names on page `i` (pages are `0, 1, 2, ...`) in calling order, and whether another page exists.

- Yield the names one at a time, page after page.
- Ask for a page **only when a name from it is needed**: page `i + 1` is fetched only after the reader asks for more than page `i` holds.
- A page may have no names while `more` is `true`. Go on to the next page.
- After a page with `more` equal to `false`, finish.

The program around your function is written for you. For each doctor it makes a new generator and reads at most `k` names with `for await`, then stops.
