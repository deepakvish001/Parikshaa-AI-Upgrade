Tumhe `n` food stalls ke khulne ke times aur `q` moments diye hain. **Har moment `p` ke liye print karo ki us pal kitne stalls khule hain** (koi na ho to `0`).

Stall `i` moment `l` se moment `r` tak **khula** hai: moment `l` par khula hai aur moment `r` par band. Yaani wo `p` par theek tab khula hai jab `l ≤ p < r`. Moments seconds me gine jaate hain.

Jo stall moment `50` par band hota hai wo moment `50` par khula nahi hai, chahe usi pal koi doosra stall khule. Do stalls ke times bilkul same ho sakte hain.

`stallsOpen(stalls, moments)` function likho (Python aur C me: `stalls_open`) jo moments ke order me saare jawab lautaaye. Har moment ke liye har stall check karna bahut slow hai.
