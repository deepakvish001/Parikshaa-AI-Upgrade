Ek training run step $k$ ke baad ruka aur ek saved file se dobara shuru hua. Loss uchhal gaya, aur kisi ko lagta hai ki file mein sab kuch nahi tha. Tumhare paas saare steps ke gradients hain aur wo weights jo dobara shuru hote hi log hue. Pata lagao ki kya gayab tha.

Har weight ke do averages hain, $m$ aur $v$, dono step 1 se pehle 0, aur run ka ek step counter $t$ hai, jo step 1 se pehle 0 hai. Gradient $g$ wala step har weight ke liye ye karta hai:

$$t \leftarrow t + 1 \qquad m \leftarrow b_1 m + (1 - b_1) g \qquad v \leftarrow b_2 v + (1 - b_2) g^2$$

$$w \leftarrow w - lr \cdot \frac{m / (1 - b_1^t)}{\sqrt{v / (1 - b_2^t)} + eps}$$

Weights khud theek save hue the. Step $k$ aur step $k + 1$ ke beech inmein se theek ek baat hui:

- `0`: kuch nahi khoya;
- `1`: $m$ kho gaya, isliye wo har weight ke liye phir 0 hai;
- `2`: $v$ kho gaya, isliye wo har weight ke liye phir 0 hai;
- `3`: counter kho gaya, isliye $t$ phir 0 hai, jabki $m$ aur $v$ bache hain;
- `4`: teeno kho gaye.

Uske baad run upar wale rule se hi aage badhta hai.

**`what_was_lost(grads, k, w_stop, log, lr, b1, b2, eps)` likho.** `grads` ka shape `(k + s, d)` hai, har step ki ek row. `w_stop` mein step $k$ ke baad ke `d` weights hain. `log` ka shape `(s, d)` hai: steps $k + 1$ se $k + s$ ke baad ke weights, 6 decimals tak round kiye hue. Do values return karo:

- 0 se 4 tak ka code;
- **hop**: step $k + 1$ ki lambai $\|\Delta w\|$ jo rule is nuksaan ke saath deta hai, bhaag usi step ki wo lambai jab kuch na khoya ho. Dono ko rule se nikalo, round kiye hue log se nahi.

Ye pakka hai ki sahi code log se rounding tak milta hai, ki baaki har code kam se kam ek logged number se `0.0001` ya zyada chookta hai, aur ki bina nuksaan wala step $k + 1$ `0.0001` se chhota nahi hai. Inputs ko mat badalna.
