**Repair `send_changes(source, portal, notebook, size)`** in the editor: every change must reach the portal, and a change the portal has stored must not be sent again.

The program runs every hour. It sends a cold storage's changes to the mandi portal and keeps in a notebook how far it has come. The portal was down for a while, and since then some lots have **never** arrived, although every later run ended well.

- `notebook.load()` gives the saved time, `0` at first. `notebook.save(time)` writes it. Nothing else stays from one run to the next.
- `source.changed_after(time)` returns the changes whose `changed_at` is greater than `time`, oldest first. No two changes have the same `changed_at`.
- `portal.write(batch)` sends a list of at most `size` changes. The portal stores them from the front and returns **how many it stored**: nearly always all, but fewer when its queue is full, even `0`.
- When the portal is down, `portal.write` raises `PortalDown` and stores nothing.

The rules:

1. Send the changes in order, in batches of `size`. The last one can be shorter.
2. When the portal stores fewer than you sent, or is down, this run is over. The next run goes on from there.
3. You need not catch `PortalDown`: the program that calls you logs it and comes back an hour later.
