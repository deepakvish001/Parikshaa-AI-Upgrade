## Samasya

**Har gym ke liye, is hafte ka jo hissa ho chuka hai uski tulna pichhle hafte ke unhi weekdays se karo.**

## Samasya samjho

Tile ki ginti galat nahi thi. Woh 2 din ko 7 din se compare kar raha tha. Aisa tile har Wednesday girawat aur har Sunday chamatkar dikhata hai, aur ek mahine baad us par koi bharosa nahi karta.

Yahan 2 cheezein adhoori hain: hafta, aur khud export wala din.

> **Note:** Har report se poochho: iska data kab tak ka hai? Phir wahi report par likho. Yahan yeh kaam `days` karta hai.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 Wednesday 24 June ko copy hua. Aakhri poora din Tuesday 23 June hai, aur uska Monday 22 June. Dono dates ko 7 din peeche le jaane se 15 aur 16 June milte hain, bilkul wahi weekdays. Baner upar hai, 2 ke saamne 3, jabki purana tile 5 ke saamne 3 bolta.

Visit matlab ek din me ek member, isliye pehle gym, member aur din ka `DISTINCT` lete hain. Phir teeno, yaani 3 ginti, usi saaf list se hoti hain.

Monday nikaalne me dhyaan do. `'weekday 0', '-6 days'` hafte ke 7 dinon ke liye sahi hai. `'weekday 1', '-7 days'` sahi lagta hai, par agar din khud Monday ho to ek hafta zyada peeche chala jaata hai.

## Code likho

LEFT JOIN `gyms` se shuru hota hai, isliye jo gym band tha uski row bhi zeros ke saath aati hai.

[[code-tabs]]

## Jaancho aur seekho

Monday, Tuesday aur Sunday ke exports, aur New Year wala hafta test karo. **Time complexity:** `S` swipes ki distinct list ke liye `O(S log S)`, phir ek pass.
