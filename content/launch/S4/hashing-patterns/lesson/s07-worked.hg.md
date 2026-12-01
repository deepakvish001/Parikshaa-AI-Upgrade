Hal kiye udaharan 1 se 3 complement, frequency aur jodi ginne wale sections me hain. Yahan wo **hal kiye udaharan 4** ke saath aamne-saamne hain, jo apne words input se padhta hai, taaki tum apne bhi try kar sako.

| udaharan | pattern | key | kaunsa jaal dikhata hai |
|---|---|---|---|
| 1: kurtas aur dupattas | complement | `T - x` | T = 2x par pehle daalna self-pairs ginta hai |
| 2: canteen cards | frequency map | card number | map ka koi kram nahi; majority ko 2·c > n chahiye |
| 3: cash box ke badlaav | pehle gino, phir jodo | remainder | `-3 % 5` `-3` hai; jawab ko 64 bits chahiye |
| 4: spelling club | grouping | sorted letters, letter shape | `c.toString()` key nahi hai |

**Hal kiya udaharan 4.** Mrs. Saxena Lucknow me ek spelling club chalati hain. Unke paas 11 word cards hain: `stop pots loop noon tops pool deed spot polo moon toot`. Wo unhe 2 tarah se dheron me baant-ti hain. Sirf signature badalti hai; grouping ka code wahi hai.

- **Same letters.** Key sorted word hai. `stop`, `pots`, `tops` aur `spot` sab `opst` bante hain: 4 ka 1 dher. `loop`, `pool` aur `polo` sab `loop` bante hain. Baaki 4 words akele hain. 6 dher.
- **Same shape.** Har naye letter ko agla code milta hai: a, b, c, aur aage. `noon`, `deed` aur `toot` sab `abba` hain. `loop`, `pool` aur `moon` sab `abbc` hain. `stop` ke 4 anagrams `abcd` hain, aur `polo` `abcb` hai, akela. 4 dher.

To wahi 11 cards key ke hisaab se 6 dher ya 4 dher dete hain. `moon` shape se `loop` aur `pool` ke saath judta hai, halaanki letters se uska unke saath koi dher nahi.

Dher us kram me print hote hain jisme unka pehla card aaya. Java ye kram `LinkedHashMap` se paata hai. C++ keys ka alag `vector` rakhta hai, kyunki `unordered_map` ka koi kram nahi.

> **Note:** C++ me `groups[k]` aur Java me `computeIfAbsent` dono nayi key ke liye khaali list banate hain. Grouping me ye sahi hai, aur jab tum sirf padhna chahte the tab bug hai.
