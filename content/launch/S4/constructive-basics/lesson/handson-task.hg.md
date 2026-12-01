Ek kabaddi coach n players ko line me khada karta hai jinke jersey numbers 1 se n hain, har number ek baar. **Drop** wo jagah hai jahan ek jersey number theek agle wale se bada ho. Line 1 2 5 4 3 me 2 drops hain: 4 se pehle 5, aur 3 se pehle 4. Coach ko theek k drops chahiye.

**Har query ke liye aisi sabse chhoti line dictionary order me print karo, ya -1 agar kisi line me theek k drops nahi hain.**

Dictionary order 2 lines ko pehli us jagah compare karta hai jahan wo alag hon, aur wahan chhota number jeetta hai. Ye rule 1 line tay karta hai, to theek 1 sahi output hai, aur tests use theek compare karte hain.

Input me pehli line par t hai, phir t lines jinme se har ek me 2 numbers n aur k. 1 ≤ t ≤ 10^4, 1 ≤ n ≤ 10^5, 0 ≤ k ≤ 10^9, aur saari queries ke n milakar zyaada se zyaada 10^5 hain. Har query ki 1 line print karo: spaces se alag n numbers, ya -1.

n = 5 aur k = 2 ke liye jawab 1 2 5 4 3 hai. n = 4 aur k = 0 ke liye 1 2 3 4 hai, aur n = 3 aur k = 3 ke liye -1.

Is chapter ke steps use karo. Pehle ginti: n numbers me sirf n − 1 bagal wale pairs hain, to jawab kab -1 hai? Phir tukde: sorted prefix line ko chhota rakhta hai, aur k + 1 numbers ki reversed tail theek k drops banati hai. Khud ko yakeen dilaao ki koi chhoti line kaam nahi karti. Submit karne se pehle `#ifdef LOCAL` ke neeche ek brute force likho jo n ≤ 7 ke liye har permutation try kare aur theek k drops wali uski pehli line ko tumhari line se har k ke liye milaaye. Starter input padhta hai aur har query ke liye -1 print karta hai; wo line badlo. `endl` nahi, `'\n'` aur 1 string se print karo: ek test me 30000 numbers ho sakte hain.
