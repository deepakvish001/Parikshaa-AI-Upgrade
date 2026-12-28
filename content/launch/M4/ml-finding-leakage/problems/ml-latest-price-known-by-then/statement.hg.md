Amritsar ka ek kirana depot purane bills par model sikhana chahta hai. Har bill mein ek column uske item ka khareed daam hoga. Daam ki table mein har row ke do din hain: `start`, jis din se daam sach hai, aur `typed`, jis din clerk ne use computer mein likha. Clerk aksar late hota hai, isliye `typed` kabhi `start` se pehle nahi hota.

Din $T$ par kaam karne wala model sirf wahi rows dekh sakta hai jinme $\text{typed} \le T$ ho. Agar purane bills mein aise daam bhar diye jo tab tak kisi ne likhe hi nahi the, to model us cheez se seekhega jo use kabhi milegi nahi.

Isliye din $T$ par kisi item ke bill ke liye:

1. **usi item** ki wo rows dekho jinme $\text{typed} \le T$ hai (wahi din bhi gina jaata hai);
2. unmein se sabse bade `start` wali row lo; kai hon to sabse bada `typed`; phir bhi kai bachen to jo table mein sabse aakhir mein aati hai;
3. aisi koi row na ho to jawab `default` number hai.

**`known_prices(item, start, typed, price, bill_item, bill_day, default)` likho.** Pehle chaar `n` lambai ke 1-D integer arrays hain, kisi khaas kram mein nahi. `bill_item` aur `bill_day` `q` lambai ke 1-D integer arrays hain, aur `default` ek poora number. `q` lambai ka array return karo jisme har bill ka daam ho, bills ke hi kram mein. Item number naam hain, jagah nahi. 20000 rows aur 20000 bills ho sakte hain, isliye har bill ke liye poori table dobara padhna bahut dheema hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
