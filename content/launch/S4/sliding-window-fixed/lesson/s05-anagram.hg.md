Do strings **anagrams** hain jab unme wahi letters wahi counts ke saath hon: `dal`, `lad` aur `adl`. To "kya ye window word ka ulat-pulat roop hai?" ek frequency ka sawaal hai. Window ka size word ki lambai hai.

Ek seedha tareeka: window aur word dono ke counts rakho, aur har slide ke baad saare 26 counts milao. Ye O(26n) hai, jo theek hai.

Ek saaf tareeka 1 table aur 1 number rakhta hai:

- `diff[c]` = window me c ki ginti minus word me c ki ginti. Shuru me `diff[c] = -(count in word)`.
- `bad` = kitne letters ke liye `diff[c] != 0` hai.

Jab ek letter badle, use pehle aur baad me jaancho. Agar wo 0 tha, `bad++`. Agar ab 0 hai, `bad--`. Window tabhi match karti hai jab `bad == 0`.

Bhopal ki ek school bus me bachche ek game khelte hain. Wo letters ki ek line padhte hain, `aldladdxlaadlad`, aur saath-saath ke har aise 3 letters dhoondhte hain jinhe ulat-pulat karke `dal` ban sake. **Worked example 3** 13 windows me 6 matches paata hai: positions 1, 3, 4, 11, 12 aur 13 par.

Position 5 dekho: `add`. Ye sirf a aur d letters use karta hai, par d do baar aur l ek baar bhi nahi. Wahi letters kaafi nahi. Counts milne chahiye.

> **Note:** Matches overlap kar sakte hain. Positions 11, 12 aur 13 aise 3 matches hain jo letters share karte hain.
