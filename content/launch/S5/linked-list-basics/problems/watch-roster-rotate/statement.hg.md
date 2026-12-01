Shanti Nagar housing society ka ek night-watch roster hai: guards ki ek list, ek ke baad ek. Har entry sirf itna jaanti hai ki uske **theek baad** kaun sa guard likha hai. Guards `1` se `n` tak label ki tarah numbered hain, aur har guard ka ek badge number hai.

`h` roster me sabse upar wala guard hai. Har guard `i` ke liye, `next[i]` `i` ke theek baad likha guard hai, ya `0` agar `i` aakhri hai.

Taaki koi hamesha unhi raaton me na phansa rahe, society ke secretary, Bhatt ji, har hafte roster ek tay tareeke se badalte hain: **roster ka aakhri guard upar aa jaata hai**, aur baaki sab ek jagah neeche khisak jaate hain.

Roster ab `k` hafte purana hai, aur `k` `10^18` jitna bada ho sakta hai. **Har roster ke liye `k` hafton ke baad upar se badge numbers print karo.**

Ek function `rotateRight(nxt, head, k)` likho (Python aur C me: `rotate_right`) jo naya roster **sirf `next` links badal kar** banaye, `O(1)` extra memory ke saath, kisi bhi `k` ke liye `O(n)` time me, aur naye roster ke sabse upar wale guard ko lautaye. Tum pointers ya references ke saath asli nodes bana sakte ho, ya input jaise arrays deta hai unhi par kaam kar sakte ho; array wale tareeke me ek index pointer ka kaam karta hai aur `0` `nullptr` / `null` ka.

> **Note:** Hafte wala move `k` baar karna bahut dheema hai: `10^18` steps ek insaan ki zindagi se zyada lenge. Socho ki theek `n` hafton ke baad kya hota hai.
