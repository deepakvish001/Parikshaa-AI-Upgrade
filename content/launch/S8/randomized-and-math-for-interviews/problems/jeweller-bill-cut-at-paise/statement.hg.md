Ek jeweller ke billing program ko metal ka **weight** aur ek gram ka **rate** text me milta hai. Dono me decimal point aur sainkdon digits ho sakte hain, kyunki software company ka test data bahut sakht hai.

Bill `weight × rate` hai, jo point ke baad do digits par **kaata** jaata hai. Extra digits hata diye jaate hain, kabhi upar round nahi hote.

**Exact bill nikalo.**

Function `billAmount(weight, rate)` likho (Python aur C me: `bill_amount`) jo use text me lautaye.
