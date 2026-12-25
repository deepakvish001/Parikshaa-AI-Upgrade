Do cricket clubs apne players ke scores ek-ek **binary search tree** me rakhte hain: har node ke left ki saari keys uski key se chhoti hoti hain aur right ki saari keys badi. Ek tree ke andar keys sab alag hain, par dono trees me same score ho sakta hai.

Ab dono clubs ek team ban kar khelte hain. **Dono trees ke saare scores ek list me chhote se bade order me lautao.** Jo score dono trees me ho wo do baar aayega.

Trees arrays me diye hain: khaali na ho to node `1` root hai, `left[u]` aur `right[u]` node `u` ke children hain (`0` = koi nahi) aur `key[u]` uska score. Jawab aur trees ke alawa extra memory sirf trees me neeche jaate do raaston jitni rakhne ki koshish karo, yaani heights `h1` aur `h2` ke liye `O(h1 + h2)`.

Function `mergedScores(key1, left1, right1, key2, left2, right2)` likho (Python aur C me: `merged_scores`).
