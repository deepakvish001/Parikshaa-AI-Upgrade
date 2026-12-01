Hal kiye udaharan 1 se 3 sections 3 se 5 me hain. Yahan wo **hal kiye udaharan 4** ke saath bagal me hain, jo apna input padhta hai, taaki tum apna aazma sako.

| udaharan | sawaal | transform | map kya rakhta hai | kaunsa jaal dikhata hai |
|---|---|---|---|---|
| 1: chai ki tapri ka profit | total k gino | koi nahi | ginti | window 7 ki jagah 1 ginta hai |
| 2: mess ki ratings | sabse lamba average t | `a - t` | pehla index | aakhri index 7 ki jagah 3 deta hai |
| 3: rasgulle ka stock | remainder r mod k gino | `pre mod k` | ginti | saada `%` 8 ki jagah 6 ginta hai |
| 4: cricket results | lead d ki ginti aur sabse lamba | W +1, L -1, D 0 | dono | sabse lamba stretch match 1 se shuru hota hai |

**Hal kiya udaharan 4.** Ranchi ka ek cricket club apne results ek string me rakhta hai: `LWWDLWWWLDLL`. **Matches ke kitne stretches me jeet haar se theek d = 2 zyada thi, aur aisa sabse lamba stretch kaunsa hai?**

W ko +1, L ko -1 aur D ko 0 banao. Prefixes `-1 0 1 1 0 1 2 3 2 2 1 0` hain. Ab "jeet minus haar 2 hai" ka matlab "total 2" hai, aur har match par hum `pre - 2` dhoondhte hain.

Ek loop 2 maps rakhta hai. `cnt` ginta hai ki har prefix kitni baar aaya, ginti ke liye. `first` har prefix ka pehla index rakhta hai, sabse lambe ke liye. Dono khaali prefix se shuru hote hain: `cnt[0] = 1` aur `first[0] = -1`.

Program 16 stretches print karta hai. Sabse lamba matches 1..10 hai, `LWWDLWWWLD`: 5 jeet, 3 haar aur 2 draw. Match 10 par prefix 2 hai, aur `pre - 2 = 0` pehli baar khaali prefix ke roop me aata hai, index -1 par. Shuruaati entry ke bina ye stretch chhoot jaata.

Apna input aazmao: pehli line me n aur d, doosri me n results. `6 1` aur `WDLWDL` ke liye ye 6 stretches aur sabse lamba, matches 1..5, print karta hai. `3 2` aur `LLD` ke liye ye 0 aur "none" print karta hai.

> **Note:** `cnt` aur `first` pairs ke 1 map me bhi reh sakte hain. 2 maps padhne me aasaan hain, aur kharcha wahi O(n) hai.
