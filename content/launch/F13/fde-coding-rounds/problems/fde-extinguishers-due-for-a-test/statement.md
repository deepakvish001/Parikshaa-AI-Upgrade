Count, for each petrol pump, how many fire extinguishers are due for a test on `day`. **Write `due_by_site(client, day)`.**

A chain of 80 pumps reads this table every morning from a rental firm's system. A number that is too **low** is the worst mistake: a pump looks safe and is not.

**The client**

- `client.page(mark)` asks for one page and returns a dict with `status`. Begin with the mark `None`. With status `200` there are also `items`, a list, and `next`, the mark of the next page, or `null` (`None` in Python) after the last page. A failed answer sometimes has `retry_after`, in seconds.
- `client.sleep(s)` waits `s` seconds.

**When a page fails**

1. Status `429`, `500`, `502`, `503` or `504`: ask for the **same page** again, at most **4 tries for one page in a row**. Before each new try wait `retry_after` seconds if it was given, otherwise 1, 2 and 4 seconds before the second, third and fourth try.
2. Status `410`: your mark is too old. Begin again from the first page, **forget everything you have read**, and count the tries from zero. Do this once only.
3. Any other status, a second `410`, or a fourth failed try ends the work.

**What counts**

- An item has `id`, `site`, `version`, `test_by` (a day like `2026-05-01`, or `null` if it was never tested) and perhaps `scrapped`: `true`.
- The list moves while you read, so one `id` can come more than once, also on other pages. Only the item with the **highest `version`** is true.
- It is due when it is not scrapped and `test_by` is **before** `day` or `null`.

**Return** `{"state": "done", "due": {site: number}}`, only with sites that have at least one due. If the work ended early, return **no table** but a dict with `state`: `"stopped"`, `status`: the last status, and `read`: the number of different ids read since the last beginning.
