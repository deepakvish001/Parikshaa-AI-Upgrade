Ek terminal me `n` gates hain jo `m` walkways se jude hain. Har walkway dono directions me chalta hai, aur kisi bhi gate se har gate tak pahunch sakte ho.

Kabir ek lambi phone call par hai, aur wo khade hokar baat nahi kar sakta. Minute `0` par wo gate `s` par hai. **Har minute use theek ek walkway par chal kar** padosi gate par jaana hi padta hai. Wo jitni baar chahe wapas mud sakta hai aur walkway dobara le sakta hai.

Uski flight ka gate badalta rehta hai. Display par `k` announcements hain: minute `from[i]` se flight gate `gate[i]` par board hoti hai, jab tak agla announcement use badal na de. Aakhri announcement tika rehta hai. Minute `E` ke baad boarding band ho jaati hai.

**Sabse pehla minute `t ≤ E` batao jis par Kabir usi gate par khada ho jahan minute `t` par flight board ho rahi hai.** Wo saare announcements jaankar apna raasta chun sakta hai. Agar ye ho hi nahi sakta to `-1` print karo.

Function `earliestBoarding(n, edges, s, E, from, gate)` likho (Python aur C me: `earliest_boarding`).
