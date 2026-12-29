Night-watch roster guards ki ek linked list hai. Har hafte **aakhri guard sabse upar aa jaata hai**, aur baaki sab ek jagah neeche. **Har roster ke liye `k` hafton ke baad upar se badge numbers print karo.** `k`, `10^18` tak ho sakta hai.

Guards `1` se `n` numbered hain (sirf labels), aur har ek ka badge number hai. `h` sabse upar wala guard hai, aur `next[i]` guard `i` ke theek baad wala, ya `0` agar `i` aakhri hai.

`rotateRight(nxt, head, k)` function likho (Python aur C me: `rotate_right`) jo naya roster **sirf `next` links badal kar** banaye, `O(1)` extra memory aur kisi bhi `k` ke liye `O(n)` time me, aur naya top guard lautaaye. Asli nodes bana sakte ho, ya arrays par hi kaam karo; array wale tareeke me index pointer ka aur `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** `10^18` ke saath `k` baar ghumana bahut slow hai. Socho theek `n` hafton ke baad kya hota hai.
