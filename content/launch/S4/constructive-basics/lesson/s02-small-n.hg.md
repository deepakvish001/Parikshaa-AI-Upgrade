n = 10^5 ke baare me sochne se pehle, problem ko bahut chhota karo. n = 1, 2, 3 aur 4 ke liye tum aksar har jawab haath se dhoondh sakte ho. Lagbhag 8 tak ke n ke liye, ek brute force unhe ek second me dhoondh leta hai. Phir jawabon ko dekho aur poochho: kya yahan koi shape hai jo n ke saath badhti hai?

**Udaharan: sum product ke barabar.** n positive integers print karo jinka sum unke product ke barabar ho. Haath se:

| n | ek jawab | sum | product |
|---|---|---|---|
| 1 | 1 | 1 | 1 |
| 2 | 2 2 | 4 | 4 |
| 3 | 1 2 3 | 6 | 6 |
| 4 | 1 1 2 4 | 8 | 8 |
| 5 | 1 1 1 2 5 | 10 | 10 |

Product me 1 muft hai, par sum me judta hai. To 1s product ko chhue bina sum badhaate hain. Table ek andaaza deti hai: n − 2 ones, phir 2 aur n. Sum hai (n − 2) + 2 + n = 2n, aur product hai 2 · n = 2n. Yahi poora proof hai, 1 line. n = 1 ke liye akela ek number apne aap chalta hai.

**Hal kiya udaharan 1** ye ek program se karta hai. Ek brute force n = 1 se 5 ke liye, 1 se 10 tak ki n values ka har sorted array try karta hai. Wo print karta hai ki kitne jawab hain aur sabse chhota kaun sa hai. n = 5 ke liye 3 hain: 1 1 1 2 5, 1 1 1 3 3 aur 1 1 2 2 2. Construction me kai jawab hona normal hai, aur isiliye judge unme se koi bhi maan leta hai. Phir program 1000 tak ke har n ke liye andaaza banata hai aur har ek par checker chalata hai. Wo "all ok" tabhi print karta hai jab har ek pass ho. Aakhri line dikhaati hai ki checker 1 2 3 4 ko reject karta hai, jiska sum 10 aur product 24 hai. Jo checker kabhi na nahi kehta wo bekaar hai, to test karo ki wo keh sakta hai.

Isse 3 aadatein aati hain:

- **Table likho.** Ek column me jawab wo patterns dikhaate hain jo dimaag me chhupe rehte hain.
- **Dekho kya muft hai.** Yahan wo 1s the. Kahin aur wo sum me ek 0 hai, ek dohraayi value jo xor me cancel ho jaati hai, ya ek swap jo sum ko wahi rakhta hai.
- **Andaaze par bharosa check ke baad hi.** Table me 5 rows thi. Loop 1000 check karta hai.

Agar brute force n = 6 ke liye bhi dheema hai, to values chhoti karo: yahan 10 tak ki values kaafi thi, kyunki badi value product ko sum se bahut aage bhaga deti hai.
