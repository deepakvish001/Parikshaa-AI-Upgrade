A hospital server keeps today's waiting list in pages numbered `0, 1, 2, ...`. A doctor calls only as many patients as there is time for.

**Write `async function* waitingList(getPage)`.** `getPage(i)` returns a promise of `{ names, more }`: the names on page `i` in calling order, and whether another page exists.

- Yield the names one at a time, page after page.
- Ask for a page **only when a name from it is needed**: page `i + 1` is fetched only after the reader asks for more than page `i` holds.
- A page may have no names while `more` is `true`. Go on to the next page.
- After a page with `more` equal to `false`, finish.

The program around your function is written for you. For each doctor it makes a new generator and reads at most `k` names with `for await`, then stops.
