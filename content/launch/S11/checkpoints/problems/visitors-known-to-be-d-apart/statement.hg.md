Har note ke baad un visitor pairs ki ginti print karo jinke aane ke minutes ka gap pakka theek `D` hai.

- `n` visitors hain, har ek ek baar anjaan minute par aaya. `m` notes ek-ek karke padhe jaate hain.
- Note `u v w` kehta hai visitor `u`, visitor `v` ke theek `w` minute baad aaya (negative `w` matlab pehle).
- Jo note pehle accept hue notes ke saath sach nahi ho sakta wo **phek diya** jaata hai; baaki sab accept.
- Pair **D-pair** hai agar accepted notes gap ko theek `D` hone par majboor karein, kisi bhi order me, chahe kisi note me dono na hon.

Visitors ek hi minute par aa sakte hain. Pair ek baar ginta hai, aur koi khud ke saath pair nahi banata.

Function `knownPairs(n, d, notes)` likho (Python aur C me: `known_pairs`). **Har note ke baad wali ginti return karo.**
