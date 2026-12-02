Player dry-run program chalata hai. Ek chhote table me 7 buckets hain, aur keys 7, 14, 21, 28 aur 35 sab 7 ke multiples hain. Pehle plain hash har key ko bucket `k % 7` me daalta hai; phir splitmix64 har key ko bucket `mix(k) % 7` me daalta hai. Har nayi key ke liye program ginta hai ki wo kitni keys se compare hoti hai: jo keys pehle se uske bucket me hain.

| round | key | bucket | compared |
|---|---|---|---|
| plain | 7, 14, 21, 28, 35 | har baar 0 | 0, 1, 2, 3, 4 |
| plain total | | sizes 5 0 0 0 0 0 0 | 10 |
| mixed | 7, 14, 21, 28, 35 | 2, 5, 2, 4, 6 | 0, 0, 1, 0, 0 |
| mixed total | | sizes 0 0 2 0 1 1 1 | 1 |

3 cheezein dekho:

- **Plain round seedhi ki tarah badhta hai.** i-th key i − 1 keys se compare hoti hai, to n keys me 0 + 1 + ... + (n − 1) = n(n − 1)/2 compares lagte hain. 5 keys ke liye ye 10 hai; 10^5 keys ke liye lagbhag 5 · 10^9.
- **Mixing 0 collisions ka vaada nahi karti.** 7 aur 21 ab bhi bucket 2 share karte hain. Random jaise dikhne wale hashes kuch chhote clash dete hain, lagbhag utne jitne chance deta hai. Wo jo hataate hain wo hai planned clash, jo sab kuch 1 bucket me daal deta hai.
- **Yahan seed 0 par fixed hai, taaki picture dohraaye.** Asli code use clock se padhta hai, aur tab doosra run keys ko doosre buckets me daalta hai.

Player me cells 7 buckets ke sizes hain, aur chamakti cell wo bucket hai jisme abhi ki key girti hai. Play dabaane se pehle bolo ki plain round me 14 kis bucket me girta hai, aur kitni keys se compare hota hai.
