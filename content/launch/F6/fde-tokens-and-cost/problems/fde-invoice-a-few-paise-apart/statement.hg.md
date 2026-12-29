Tuition company har mahine paisa dene se pehle model vendor ka invoice apni usage sheet se milati hai.

**Customer ne kya dekha.** "Tumhari sheet aur invoice kabhi nahi milte. January mein hum unse 41 paise upar the, February mein 17 paise neeche, utne hi tokens par. Mera auditor *lagbhag* sahi bill par sign nahi karta." Accountant ne vendor ke rules bhi bheje, aur tumhe wahi rules maanne hain.

**`invoice(rows, tax)` ko** aise kaam karna chahiye. Har row ek ghante ka usage hai: `model`, `kind` (`"input"`, `"cached"` ya `"output"`), `tokens`, aur `price`, jo `"0.0225"` jaisa text hai: **1,000 tokens ke rupaye**, point ke baad chhe jagah tak. `tax` bhi text hai: percent, jaise `"18"` ya `"12.5"`.

- Jin rows ka `model`, `kind` aur `price` ek ho, wo invoice ki **ek line** banti hain. Mahine ke beech price badle to do lines banti hain. Lines usi kram mein hain jisme wo pehli baar aati hain. Wahi price hamesha ek hi tarah likha hota hai.
- Line ka `amount` uske saare tokens guna price hai, sabse paas ke paise tak round kiya hua; theek aadha paisa **upar** jaata hai.
- Tax round ki hui lines ke jod par lagta hai, aur usi tarah ek baar round hota hai. `total` wo jod plus tax hai.

Ek dict return karo jisme `lines` (har ek mein `model`, `kind`, `price`, `tokens`, `amount`), `tax` aur `total` hon. Saare amounts rupaye mein text hain, point ke baad theek do jagah: `"0.05"`, `"1204.50"`.

Program chalta hai. **Galti dhoondo aur `invoice` ko theek karo.**
