`n` gehnon par hui group jaanchon ki ledger padho, aur pata karo ki wo har gehne ke baare me kya saabit karti hai.

- Har gehna ya to **shuddh** (pure) hai ya **milawati** (mixed), aur kaunsa kya hai ye pata nahi.
- Har jaanch ek group leti hai aur sirf ye batati hai ki usme milawati gehnon ki ginti **even** (`0`) hai ya **odd** (`1`).
- Ledger ko order me line by line padho. Agar koi line ab tak rakhi hui lines ke saath sach nahi ho sakti, to use **kaat** do. Warna rakh lo.

**Poori ledger ke baad kati hui lines ki ginti do, aur har gehne ke liye batao ki rakhi hui lines kya saabit karti hain:** `P` agar wo pakka shuddh hai, `M` agar pakka milawati, `?` agar dono abhi bhi mumkin hain.

Function `readLedger(n, groups, parity)` likho (Python aur C me: `read_ledger`). Har group `n` characters ki string hai; `1` matlab wo gehna group me hai.
