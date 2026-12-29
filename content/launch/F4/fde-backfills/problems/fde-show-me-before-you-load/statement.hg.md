Ek bijli board ke pahaadi division ne do saal ki purani meter readings ek sheet mein type ki hain. Superintending engineer abhi sign nahi karenge: "Pehle dikhaiye ki ye sheet hamari table mein kya badlegi."

Load pehle se likha hai aur raat ko chalta hai. Starter mein wo `load(table, sheet)` naam se hai, wo `table` ko hi badalta hai, aur tum use call kar sakte ho. Row by row wo ye karta hai:

- jis row ka `kwh` `null` hai wo chhod di jaati hai (gate band tha);
- key banti hai meter number se, aas paas ke spaces hataakar, capital letters mein, phir ek space aur din: `"HP-12 2023-04-30"`;
- jo key table mein hai use naya `kwh` milta hai; baaki har key nayi row ban jaati hai.

**`preview(table, sheet)` likho.** Ye `table` mein kuch nahi badalta aur ek dict lautata hai jo batata hai ki `load` ke baad kya hoga, abhi ki table ke mukaable:

- `"new"`: wo keys jo abhi table mein nahi hain;
- `"changed"`: `[key, old, new]`, table ki har us key ke liye jiski reading alag ho jaayegi, dono readings ke saath;
- `"kept"`: table ki kitni rows apni reading rakhengi.

Dono lists key se sort karo. Sheet mein ek key kai baar aa sakti hai; sirf wahi ginti mein hai jo load ke ant mein bachta hai.
