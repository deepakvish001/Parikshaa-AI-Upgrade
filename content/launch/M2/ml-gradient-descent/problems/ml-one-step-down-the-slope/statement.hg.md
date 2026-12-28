Ek model ke paas kuch numbers hote hain jinhe wo badal sakta hai, inhe **weights** kehte hain. Har weight ka ek **slope** humein pata hai: wo weight thoda badhe to model ka loss (uski kul galti) kitni tezi se badhta hai. Positive slope kehta hai "bada weight bura hai". Negative slope kehta hai "bada weight achha hai".

Humein kam loss chahiye, isliye har weight ko apne slope ke **ulte** chalna chahiye. Wo kitna chalega, ye slope guna ek chhota number hai, jise **rate** kehte hain. Rate sab weights ke liye ek hi hai:

$$w_{\text{new}} = w - \text{rate} \cdot g$$

Yahan $w$ weights ki list hai aur $g$ unke slopes ki list.

**`step_down(w, g, rate)` likho.** `w` aur `g` barabar length ke 1-D float arrays hain aur `rate` ek float hai. Ek naya float array return karo: ek kadam ke baad ke weights. Slopes ko waise hi lo jaise wo hain, lambe ya chhote. Call ke baad bhi array `w` mein pehle wale hi numbers hone chahiye, kyunki team purane weights sambhal kar rakhti hai; program jaanchne ke liye unhe print karta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
