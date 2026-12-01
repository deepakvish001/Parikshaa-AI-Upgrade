Sum 1 number hai. Kuch sawaalon ko zyada chahiye: "Har window me kitni **alag** kismein hain?" Ab hum ek **frequency table** rakhte hain: `cnt[x]` batata hai x window me kitni baar hai. Hum `kinds` bhi rakhte hain, yaani kitne x ke liye `cnt[x] > 0` hai.

Slide 2 counts badalti hai:

- **In:** `cnt[in]++`. Agar ye 0 se 1 hua, to nayi kism aayi: `kinds++`.
- **Out:** `cnt[out]--`. Agar ye 1 se 0 hua, to us kism ki aakhri cheez gayi: `kinds--`.

Har update O(1) hai, to poora pass ab bhi O(n) hai.

Kamla Varanasi me maalaayein bechti hai. Uski ladi me 10 phool hain: `GGRMGGJRRJ` (genda, rose, mogra, jasmine). Har customer ko lagaatar 5 phoolon ka tukda milta hai. **Worked example 2** har tukde ki kismein 3 tareeke se print karta hai:

- count array `cnt[26]`, `letter - 'A'` se index;
- ek map jo count 0 hone par key erase karta hai;
- ek map jo kabhi erase nahi karta.

Phool 5 se 9 wale tukde tak 3 tareeke ek jaisa kehte hain. Wahan, kabhi erase na karne wale map me M ab bhi count 0 ke saath pada hai. To uska size 4 kehta hai, par tukde `GGJRR` me sirf 3 kismein hain.

> **Note:** Map ka size keys ginta hai, 0 se zyada count wali keys nahi. Jis pal count 0 ho, key erase karo.
