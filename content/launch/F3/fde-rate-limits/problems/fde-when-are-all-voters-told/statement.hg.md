Somvaar ko election officer poochte hain: "80,000 voters ko batana hai ki unka booth badal gaya. Matdaan guruvaar ko hai. **Aakhri voter ko kab pata chalega?**" Tumhe text service ki limits pata hain, isliye kuch bhejne se pehle hi jawab de sakte ho.

- Ek call mein `per_call` tak voters jaate hain.
- Service ek minute mein `per_minute` calls leti hai aur ek din mein `per_day` calls. Din ki ginti aadhi raat ko phir se shuru hoti hai.
- Texts sirf din mein ja sakte hain: har din ke minute `opens`, `opens + 1`, …, `closes - 1` mein. Minute aadhi raat se gine jaate hain, isliye `540` matlab 09:00.
- Tumhari script day 1 ko minute `start` par shuru hoti hai. Ye `opens` se pehle ya `closes` ke baad bhi ho sakta hai.

Script bina wajah kabhi nahi rukti: jis minute mein texts ja sakte hain, usme wo utni calls karti hai jitni baaki hain aur allowed hain.

**`last_call(plan)` likho.** `plan` ek dict hai jisme `voters`, `per_call`, `per_minute`, `per_day`, `opens`, `closes` aur `start` hain. Ek dict return karo:

- `"calls"`: kul kitni calls chahiye;
- `"day"`: aakhri call ka din, pehle din ke liye `1`;
- `"clock"`: aakhri call ka minute `"HH:MM"` mein, jaise `"09:07"`.
