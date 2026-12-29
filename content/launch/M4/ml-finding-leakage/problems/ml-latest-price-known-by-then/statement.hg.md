Har bill ke liye uske item ka wo buying price nikaalo **jo bill wale din tak computer mein type ho chuka tha**.

Har price row mein do din hain: `start`, jis din se price sach hai, aur `typed`, jis din clerk ne use daala. `typed` kabhi `start` se pehle nahi hota. To kisi item ke din $T$ wale bill ke liye:

1. **usi item** ki wo rows dekho jinme $\text{typed} \le T$ (usi din wali bhi gini jaati hai);
2. inme se sabse bade `start` wali row lo; kai hon to sabse bada `typed`; phir bhi kai bachein to jo table mein sabse baad mein aaye;
3. aisi koi row na ho to jawab number `default` hai.

**`known_prices(item, start, typed, price, bill_item, bill_day, default)` likho.** Pehle chaar `n` lambai ke 1-D integer arrays hain, kisi khaas kram mein nahi. `bill_item` aur `bill_day` `q` lambai ke 1-D integer arrays hain, aur `default` poora number hai. Har bill ke price wala `q` lambai ka **array return karo**, bills ke kram mein.

Item numbers naam hain, positions nahi. 20000 rows aur 20000 bills ho sakte hain, isliye har bill ke liye poori table dobara padhna bahut time lega. Inputs mat badalna.
