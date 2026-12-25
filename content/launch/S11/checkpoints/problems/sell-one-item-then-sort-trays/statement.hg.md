Ek pawnbroker ke paas `n` items ek row me hain, daam `price[1..n]`. Wo **theek ek** item bechta hai. Baaki items khaali jagah bhar dete hain aur apna order rakhte hain.

Phir wo `n - 1` items ki row ko **trays** me kaatta hai: padosi items ke blocks, har item theek ek tray me. Har tray ko wo alag se sort karta hai, sasta pehle. Items ek tray se doosri me kabhi nahi jaate. Iske baad **poori row order me honi chahiye**: koi item apne daayein wale item se mehnga na ho.

**Wo kaunsa item beche ki trays ki ginti zyada se zyada ho sake?** Trays ki wo ginti aur beche jaane wale item ki position (1 se, asli row me) batao. Agar kai items se same ginti milti hai, to sabse baayein wala batao.

Function `bestSale(n, price)` likho (Python aur C me: `best_sale`) jo trays ki ginti aur position lautaye.
