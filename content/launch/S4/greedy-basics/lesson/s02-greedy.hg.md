Greedy algorithm jawab ko steps me banata hai. Har step par wo un choices ko dekhta hai jo abhi bhi allowed hain, kisi simple rule se jo **abhi sabse acchi** hai use leta hai, aur us par tik jaata hai. Wo kabhi koi choice wapas nahi leta.

Ek chhota case lo. Indore ki ek stationery shop par Meena ke paas 300 rupaye hain, aur 12 items ki keemat `120 35 60 250 15 90 45 180 75 20 140 55` hai. **Wo sabse zyada kitne items khareed sakti hai?** Har item ek jaisa ginta hai, to rule seedha hai: jab tak paise hain, bacha hua sabse sasta item khareedo. Sorted keematein `15 20 35 45 55 60 75 ...` hain. Pehle 6 ki keemat 15 + 20 + 35 + 45 + 55 + 60 = 230 hai. 7th 75 ka hai, aur 230 + 75 = 305 300 se zyada hai, to wo 6 par rukti hai. Baad ka har item bhi kam se kam 75 ka hai, to loop wahin `break` kar sakta hai.

Ye best kyun hai? Maan lo k items ka koi aur set budget me aata hai. Uske sabse mehnge item ko us sabse saste item se badlo jo set me nahi hai, agar wo sasta hai. Cost nahi badhti aur ginti k hi rehti hai. Dohraate raho, aur set k sabse saste items ban jaata hai, jo isliye budget me bhi aate hain. To koi set greedy ki ginti ko nahi harata. Ye "greedy choice ki taraf swap" wala step exchange argument hai; agle sections ise baar baar use karte hain.

2 properties greedy ko sahi banati hain. Interview me tum inhe bol sakte ho:

- **Greedy choice property.** Kisi best jawab me greedy ki pehli choice hoti hai. (Yahan: kisi best set me sabse sasta item hai.)
- **Optimal substructure.** Us choice ke baad jo bachta hai wo usi tarah ka chhota problem hai, aur uska best jawab, pehli choice ke saath, poore ka best jawab hai. (Yahan: wahi shop, item ke bina aur kam paison ke saath.)

Dono milkar greedy ko 1 safe step dohraane dete hain jab tak problem khaali na ho.

Neeche ka program 5 budgets ke liye greedy chalata hai aur har jawab ko 12 items ke saare 4096 subsets se check karta hai. Aisa check likhna sasta hai aur galat greedy ko turant pakad leta hai. 10 ka budget dekho: sabse sasta item bhi 15 ka hai, to jawab 0 hai, aur loop ise bina kisi special case ke sambhaal leta hai.
