Do **binary search trees** ki saari keys ek sorted list me lautao. Aise tree me har node ke left ki saari keys uski key se chhoti aur right ki saari badi hoti hain. Ek tree ke andar keys sab alag hain, par dono trees me same key ho sakti hai.

**Dono trees ki saari keys chhote se bade order me lautao.** Jo key dono trees me ho wo do baar aayegi.

Trees arrays me diye hain: khaali na ho to node `1` root hai, `left[u]` aur `right[u]` node `u` ke children hain (`0` = koi nahi) aur `key[u]` uski key. Jawab aur trees ke alawa extra memory sirf trees me neeche jaate do raaston jitni rakhne ki koshish karo, yaani heights `h1` aur `h2` ke liye `O(h1 + h2)`.

Function `mergedScores(key1, left1, right1, key2, left2, right2)` likho (Python aur C me: `merged_scores`).
