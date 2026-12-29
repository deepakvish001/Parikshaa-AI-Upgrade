`c` trays wala cache banao jo sabse purana use hua hataye, festival se pehle regular.

Har tray ka `key`, `value` aur class hai: `1` regular, `2` festival.

- `get key`: counter par ho to value print karo, warna `-1`. Ye **use** ginta hai.
- `put key value cls`: tray counter par ho to value aur class badlo (ye use hai). Nayi ho aur counter **bhara** ho to pehle **sabse purana use hua regular tray** hatao; koi regular na ho tabhi sabse purana festival tray.

**Har `get` ka jawab print karo.**

`getTray(key)` aur `putTray(key, value, cls)` likho (Python aur C me: `get_tray`, `put_tray`), dono O(1), key se node ka map aur **do doubly linked lists** ke saath, har class ki ek, sabse haal me use hua aage.

> **Note:** Regular tray pehle hatta hai chahe festival tray bahut purana ho. Update se tray doosri class me ja sakta hai.
