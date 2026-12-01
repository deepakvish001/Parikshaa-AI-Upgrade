Ravi Nagpur me auto-rickshaw chalata hai. Wo har din ki kamaai likhta hai. Uska bhai poochta hai: "Lagaatar kaunse 4 din me sabse zyada kamaai hui?" Ek ke baad ek aane wale 4 dinon ka har set ek **window** hai. Window ka size fixed hai, k = 4, aur wo ek baar me 1 din aage khiskti hai.

Ye sawaal baar-baar aata hai:

- Lagaatar k dinon ka sabse achha (ya sabse bura) total: sales, baarish, runs, marks.
- Har k readings ka average, jaise 7-day average.
- k ke har block me kitne **alag** items hain: phoolon ki kismein, mithaiyon ki kismein.
- Kya k letters ka koi block ek word wale hi letters use karta hai? Ye ek **anagram window** hai.

In sab ki shakal ek hai. n values ka ek array hai, aur hum saath-saath baithe k values ka har block dekhte hain. Aise theek **n - k + 1** blocks hote hain.

Dheema tareeka har block ko shuru se jodta hai. **Sliding window** ek block ka jawab rakhti hai aur window khiskne par use theek karti hai: right se 1 value aati hai, left se 1 value jaati hai. To har kadam O(1) ka hai, aur poora kaam O(n).

> **Note:** Ye pichhle chapter ka two-pointer idea hai, ek niyam ke saath: 2 pointers ke beech ka gap kabhi nahi badalta. Left end hamesha right end se k jagah peeche rehta hai.
