A customs broker gets all the papers of a shipment as one scan: invoice, packing list, certificate, one behind the other. Each kind is read with its own prompt, so the kind of every page must be known first. The first version looked for the word *invoice* anywhere on a page. A proforma, which is only a price offer, was taken for the invoice, and duty was paid on the wrong amount. A packing list had the same fate, because it said "as per invoice 4471".

**Write `kinds_of(pages, titles)`.** A page is a list of its lines. `titles` maps each kind to its title phrases, for example `"proforma": ["proforma invoice", "price offer"]`. Return a list with one kind for each page, by these rules:

1. Only the **head** of a page counts: its first three lines that are not blank.
2. Compare words. Capital or small letters do not matter, and everything that is not a letter or a digit counts as a space. So `PACKING-LIST:` holds the phrase `packing list`, but `invoiced` does not hold `invoice`.
3. The topmost line of the head that holds a phrase decides. If it holds several, the **longest** phrase wins. If two are equally long, the one further left wins.
4. A page without a title in its head goes on with the paper before it: it has the kind of the page before. When there is no page before it, the kind is `unknown`.
