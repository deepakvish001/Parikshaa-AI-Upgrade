A card printer has a few computers that turn an order's design into a print file. Files wait in one queue, first come, first served. A big wedding planner sends 60 albums at ten in the morning, and for each one our program fetches heavy pictures from the planner's own slow server.

**What the customer saw.** "Mrs Pillai wanted 50 plain cards, a file of one minute. She sat here until two. All four computers were fetching the planner's pictures." The owner, Mr Fernandes, wants to buy four more computers. You suggest a rule instead: **one customer may keep at most `per` computers busy at the same time**. Before he agrees, he wants to see yesterday again, once as it was and once with the rule.

**Write `replay(files, computers, per)`.** `files` is the queue in the order in which the files came. Each is a dict with `who` (the customer), `at` (the second at which it came) and `takes` (the seconds that one computer needs for it).

- A computer that is free takes at once the file that came **first among those that may run**: files that are waiting and whose customer keeps fewer than `per` computers busy at that moment. Files of a customer who has reached the limit keep their place, and the others pass them.
- A file that starts at second `s` ends at `s + takes`. In that same second its computer can take the next file, and a file that comes in that second is already waiting.
- Return a dict: `starts`, the second at which each file starts, in the order of `files`; and `longest`, a dict from each customer to the longest wait of one of their files (start minus `at`).

The program around your function calls it twice for each day: with `per` equal to `computers`, which is yesterday as it was, and with the rule.
