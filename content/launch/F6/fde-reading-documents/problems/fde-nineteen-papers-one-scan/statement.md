Tell for each page of a scan what kind of paper it belongs to, from the titles at the top of the pages.

A customs broker gets all papers of a shipment as one scan. The first version looked for the word *invoice* anywhere on a page, so it took a proforma, which is only a price offer, for the invoice.

**Write `kinds_of(pages, titles)`.** A page is a list of its lines. `titles` maps each kind to its title phrases, for example `"proforma": ["proforma invoice", "price offer"]`.

1. Only the **head** of a page counts: its first three lines that are not blank.
2. Compare words. Capital or small letters do not matter, and everything that is not a letter or a digit counts as a space. So `PACKING-LIST:` holds the phrase `packing list`, but `invoiced` does not hold `invoice`.
3. The topmost line of the head that holds a phrase decides. If it holds several, the **longest** phrase wins, counted in characters with spaces. If two are equally long, the one further left wins.
4. A page without a title in its head has the kind of the page before. When there is no page before it, the kind is `unknown`.

**Return a list with one kind for each page.**
