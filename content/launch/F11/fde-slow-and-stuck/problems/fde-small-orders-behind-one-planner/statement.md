Replay one day of a file queue under the rule that **one customer may keep at most `per` computers busy at the same time**.

A card printer's computers turn designs into print files, first come, first served. A wedding planner sent 60 slow albums at ten in the morning.

**What the customer saw.** "Mrs Pillai wanted 50 plain cards, a file of one minute. She sat here until two." The owner wants to buy four more computers. You suggest the rule, and he wants to see yesterday without it and with it.

**Write `replay(files, computers, per)`.** `files` is the queue in the order in which the files came. Each is a dict with `who` (the customer), `at` (the second at which it came) and `takes` (the seconds that one computer needs).

1. A free computer takes at once the file that came **first among those that may run**: waiting files whose customer keeps fewer than `per` computers busy at that moment. Files of a customer at the limit keep their place, and the others pass them.
2. A file that starts at second `s` ends at `s + takes`. In that same second its computer can take the next file, and a file that comes in that second is already waiting.

**Return a dict**: `starts`, the second at which each file starts, in the order of `files`; and `longest`, a dict from each customer to the longest wait of one of their files (start minus `at`).

Your function is called twice for each day: with `per` equal to `computers`, which is yesterday as it was, and with the rule.
