**Write `rules_today(passages, day)`: pick the passages that hold on one day.**

A university's helper gave two closing times for the hostel gate. Old circulars stay on the website, and next term's are already there.

`day` is a date like `"2026-03-14"`. Each passage is a dict:

- `id`;
- `topic`: what it settles, such as `hostel/gate`, or `None` for ordinary text that no circular replaces;
- `issued`: the day it was signed;
- `starts`: the first day it holds, before or after `issued`;
- `ends`: the last day it holds, or `None`;
- `text`: the rule, or `None` if this circular only **takes back** the earlier rule of its topic.

Rules:

1. A passage is **in force** if `starts <= day` and `day` is not after `ends`.
2. Of the passages in force on one topic only the **newest** counts: the latest `starts`, then the latest `issued`, then the one later in the list.
3. If the newest has no text, the topic has no rule today.

**Return `{"use": use, "aside": aside}`.** `use` holds, in the order of the list, the ids of every topic's newest rule and of every passage in force without a topic. `aside` maps every other id to its reason:

- `"not yet"`: it starts after `day`;
- `"over"`: it has ended;
- `"taken back"`: it is the newest of its topic and has no text;
- `"older"`: it is in force, but a newer one on its topic is too.
