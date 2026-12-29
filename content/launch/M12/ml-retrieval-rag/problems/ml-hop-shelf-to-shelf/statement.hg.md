Har query ke liye layered graph search (HNSW jaisa) chalao. Mile hue sabse paas ke notes return karo, aur ye bhi ki kitne alag notes ki doori naapni padi.

**`hop_search(notes, floors, start, queries, k, ef)` likho.**

- `notes`: shape `(n, d)`. `queries`: shape `(q, d)`.
- `floors[0]` sabse upar ka floor hai, aakhri wala neeche ka. `floors[f][i]` ek array hai jisme floor `f` par note `i` ke neighbours hain, badhte order mein, khaali bhi ho sakta hai.

Note A, note B se **zyada paas** hai agar sawaal se uski squared seedhi doori chhoti hai, ya dono barabar hain aur A ka id chhota hai.

Search sabse upar ke floor par note `start` se shuru hoti hai.

**Bottom se upar har floor par:** apne note ke is floor ke saare neighbours dekho. Unme sabse paas wala tumhare note se zyada paas ho to wahan jao aur phir dekho. Warna usi note par rehkar ek floor neeche utro.

**Bottom floor par:** ek list rakho, shuru mein sirf wo note jis par utre ho. Baar baar: list ka sabse paas wala note lo jo is floor par abhi **opened** nahi hua, use open karo, aur uske saare bottom neighbours list mein daalo, har note zyada se zyada ek baar. Phir list ko uske `ef` sabse paas ke notes tak kaat do. Jab list ka har note opened ho jaaye to ruko. Jawab list ke `k` sabse paas ke notes hain, paas wala pehle; list chhoti ho to poori list.

**Bill.** Note ki doori pehli baar zaroorat padne par naapi jaati hai: `start` ki shuruaat mein, baaki ki jab wo pehli baar neighbour ki tarah dekha jaaye. Us sawaal ke liye wo saare floors par yaad rehti hai. Yaani bill naape gaye **alag** notes ki ginti hai.

**Har sawaal ke liye ek pair return karo**: bill aur ids ki list. Inputs ko mat badalna.
