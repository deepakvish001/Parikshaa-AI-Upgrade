"When does the hostel gate close?" The helper of Sarvodaya University said 9 pm on Monday and 10 pm on Tuesday. Both came from real circulars: nobody takes old ones off the website, and next term's are already there. All of them reached the model together, and it picked one.

Clean this up before the prompt is built. **Write `rules_today(passages, day)`.** `day` is a date like `"2026-03-14"`. Each passage is a dict:

- `id`;
- `topic`: what it settles, such as `hostel/gate`, or `None` for ordinary text that no circular replaces;
- `issued`: the day it was signed;
- `starts`: the first day it holds, before or after `issued`;
- `ends`: the last day it holds, or `None` if it has no end;
- `text`: the rule, or `None` when this circular only **takes back** the earlier rule of its topic.

A passage is **in force** if `starts <= day` and `day` is not after `ends`. Of the passages on one topic that are in force, only the **newest** counts: the one with the latest `starts`; if equal, the latest `issued`; if still equal, the one that stands later in the list. If the newest one takes the rule back, there is no rule on this topic today.

Return `{"use": use, "aside": aside}`. `use` holds the ids for the prompt, in the order of the list: the newest rule of every topic, and every passage without a topic that is in force. `aside` maps every other id to the reason:

- `"not yet"`: it starts after `day`;
- `"over"`: it has ended;
- `"taken back"`: it is the newest of its topic and has no text;
- `"older"`: it is in force, but a newer one on its topic is too.
