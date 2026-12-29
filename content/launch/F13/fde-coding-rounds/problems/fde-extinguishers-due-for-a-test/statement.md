A chain of 80 petrol pumps rents fire extinguishers from a firm, and the firm's system lists them page by page. Ms. Rezwana, who answers for safety, wants one table every morning: how many extinguishers at each pump are due for a test? A number that is too **low** is the worst thing you can give her: a pump looks safe and is not.

**Write `due_by_site(client, day)`.** `client` is given to you:

- `client.page(mark)` asks for one page and returns a dict with `status`. Begin with the mark `None`. With status `200` there are also `items`, a list, and `next`, the mark of the next page, or `null` (`None` in Python) after the last page. Sometimes a failed answer has `retry_after`, in seconds.
- `client.sleep(s)` waits `s` seconds.

**When a page fails.** After status `429`, `500`, `502`, `503` or `504` ask for the **same page** again, at most **4 tries for one page in a row**. Before each new try wait `retry_after` seconds if it was given, otherwise 1, 2 and 4 seconds before the second, third and fourth try. Status `410` means that your mark is too old: begin again from the first page, and **forget everything you have read**; the tries begin at zero as well. Do that once only. Any other status, a second `410`, or a fourth failed try ends the work.

**What counts.** An item has `id`, `site`, `version`, `test_by` (a day like `2026-05-01`, or `null` if it was never tested) and perhaps `scrapped`: `true`. The list moves while you read, so the same `id` can come more than once, also on other pages: only the item with the **highest `version`** is true. It is due when it is not scrapped and `test_by` is **before** `day` or `null`.

Return `{"state": "done", "due": {site: number}}` with only the sites that have at least one due. If the work ended early, return a dict with `state`: `"stopped"`, `status`: the last status, and `read`: the number of different ids read since the last beginning, and **no table**.
