Ek handloom shed toote dhaage dhoondhne ke liye har saree ki photo leta hai. Photos `x` ka shape `(N, C, H, W)` hai: photo, channel, row, column. Ek layer un par `M` kernels khiskaati hai. Uske weights `w` ka shape `(M, C, kh, kw)` hai aur `b` mein har kernel ka ek bias hai. Kernels flip nahi hote. Har photo ke chaaron taraf pehle `pad` zeros ka border lagta hai; window ek baar mein `stride` pixels khisakti hai, neeche bhi aur daayein bhi. Isliye neeche ki taraf `oh = floor((H + 2·pad - kh) / stride) + 1` jagahein hain aur daayein `ow = floor((W + 2·pad - kw) / stride) + 1`.

Shed ka computer sirf ek kaam mein bahut tez hai: ek bada matrix product. Isliye hum patches ko ek table ke columns bana dete hain.

**`layer_by_columns(x, w, b, stride, pad)` likho.** Saare inputs integer arrays hain. Teen arrays return karo:

- `cols`, shape `(C·kh·kw, N·oh·ow)`. Har **column** ek patch hai. Column ke andar pehle channel 0 ke saare numbers, phir channel 1, aur aise hi aage; channel ke andar patch row dar row padha jaata hai. **Columns** ka kram pehle photo se, phir window ki jagah se: jagahon ki sabse upar wali row baayein se daayein, phir agli row.
- `out`, shape `(N, M, oh, ow)`: layer ka output. Photo $n$, kernel $m$ aur ek jagah ke liye ye hai

$$\text{out} = b_m + \sum_{c, i, j} w_{m c i j} \cdot \text{patch}_{c i j}$$

- `counts`, shape `(H, W)`: **ek** photo ke har asli pixel ke liye, kitni window jagahein use dhakti hain. Border `counts` mein nahi aata. Jis pixel tak koi window nahi pahunchti uska count 0 hai.

Inputs ko mat badalna.
