C++ aur Java dono me 2 tarah ke set aur map hain. Hash wale is chapter me hain. Sorted wale (C++ me `set` / `map`, Java me `TreeSet` / `TreeMap`) keys ko balanced search tree me rakhte hain aur agle chapter me aate hain.

| Sawaal | Hash: `unordered_map` / `HashMap` | Sorted: `map` / `TreeMap` |
|---|---|---|
| insert, find, erase | O(1) average, O(n) worst | O(log n), hamesha |
| Sabse chhoti, sabse badi, x se upar agli key | nahi | haan |
| Key ko kya chahiye | ek hash aur `==` (Java: `hashCode`, `equals`) | `<` (Java: `compareTo` ya `Comparator`) |
| Loop ka kram | tay nahi | sorted |
| C++ me `pair` key | built-in hash nahi | chalta hai |

**Seedha niyam.** Sirf "kya ye hai?" aur "kitne?" → hash. Kram se juda kuch bhi (sabse chhota, agla bada, a aur b ke beech ki keys) → sorted. Ant me ek baar counts kram me print karna hash map ke saath keys ke 1 sort se theek hai, jaise hal kiye udaharan 4 me.

> **Note:** n = 10^5 ke liye O(log n) lagbhag 17 kadam hai, to sorted map shayad hi kabhi bahut dheema hota hai. Jab kram ya pakka worst case maayne rakhe tab use chuno.
