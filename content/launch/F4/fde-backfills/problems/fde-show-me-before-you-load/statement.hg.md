**`preview(table, sheet)` likho**: batao ki load hamari table mein kya badlega, `table` mein kuch bhi badle bina.

Ek bijli board ne purani meter readings ek sheet mein type ki hain. Engineer pehle dekhna chahte hain ki sheet kya badlegi, tabhi sign karenge.

Load starter mein `load(table, sheet)` naam se hai. Wo `table` ko hi badalta hai, aur tum use call kar sakte ho. Row by row:

- jis row ka `kwh` `null` hai wo chhod di jaati hai;
- key banti hai meter number se, aas paas ke spaces hataakar, capital letters mein, phir ek space aur din: `"HP-12 2023-04-30"`;
- jo key table mein hai use naya `kwh` milta hai; baaki har key nayi row ban jaati hai.

**Ek dict return karo** jo load ke baad ki table ko abhi ki table se compare kare:

- `"new"`: wo keys jo abhi table mein nahi hain;
- `"changed"`: `[key, old, new]`, table ki har us key ke liye jiski reading alag ho jaayegi;
- `"kept"`: table ki kitni rows apni reading rakhengi.

Dono lists key se sort karo. Sheet mein ek key kai baar aa sakti hai; sirf wahi ginti mein hai jo load ke ant mein bachta hai.
