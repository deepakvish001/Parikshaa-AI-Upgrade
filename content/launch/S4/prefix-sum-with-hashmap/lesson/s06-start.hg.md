Is chapter ka har template loop se pehle map me ek entry daalta hai. Ye sabse zyada bhooli jaane wali line hai, isliye iska apna section hai.

Din 1 se din r tak ke stretch ka total `pre[r] - pre[0]` hai, aur `pre[0] = 0` ek bhi din nahi ka total hai: **khaali prefix**. Loop ise kabhi nahi banata, kyunki loop prefix sirf kisi din ke baad daalta hai. To hum ise haath se daalte hain:

| sawaal | shuruaati entry | matlab |
|---|---|---|
| ginti | `{0: 1}` | prefix 0 ek baar dekha gaya |
| sabse lamba | `{0: -1}` | prefix 0 index -1 par khatam hota hai, index 0 se theek pehle |

`{0: -1}` ke saath, index 0 se shuru hokar r par khatam hone wale stretch ki length `r - (-1) = r + 1` hai. Ye sahi hai.

**Iske bina kya galat hota hai?** Bhopal ki ek school bus har stop par likhti hai ki kitne bachche chadhe minus kitne utre: `2 2 -1 1 3 2`. **Stops ke kaunse stretches me theek k = 4 bachche judte hain?** Prefixes `2 4 3 4 7 9` hain. Stretches stops 1..2, 1..4 aur 4..5 hain.

- `{0: 1}` ke saath ginti 3 hai. Iske bina sirf 4..5 milta hai: 1. Stop 1 se shuru hone wala har stretch kho jaata hai.
- `{0: -1}` ke saath sabse lamba stops 1..4 hai, length 4. Iske bina sabse lamba 4..5 milta hai, length 2.

Is section ka program saare 4 numbers print karta hai, taaki tum nuksaan dekh sako.

Shuruaati entry hamesha 0 nahi hoti. "Jeet haar se d zyada" ke liye ye ab bhi `{0: ...}` hai, kyunki khaali prefix 0 hai aur sirf lookup badalta hai. Mod key ke liye bhi `{0: 1}` hai: khaali prefix ka remainder 0 hai. Prefix XOR ke liye `{0: 1}` hai, kyunki kisi value ka nahi XOR 0 hai.

> **Note:** Aisa test jisme jawab index 0 se shuru ho, chhooti hui shuruaati entry pakadta hai. Apne har test set me ek daalo: jaise `k` pehli value ke barabar.
