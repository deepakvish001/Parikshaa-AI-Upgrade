Ab tak ke text se tokens copy karke **guess** karo aur ek model call me sab check karo (prompt lookup decoding). `answer` me wo tokens hain jo model `prompt` ke baad likhta.

Text `prompt` se shuru hota hai. Jab tak `answer` ka kuch hissa baaki hai, ek **call** ye karti hai:

1. **Peeche dekho.** `n = most`, phir `most - 1`, `1` tak try karo. Text ke aakhri `n` tokens lo aur wahi `n` tokens jahan **sabse haal me pehle** khade hain wo jagah dhoondo. Pehle wali jagah aakhri `n` tokens se pehle shuru hoti hai; dono overlap kar sakte hain. Pehle aise `n` par ruko jiski jagah mile.
2. **Draft.** Us jagah ke baad wale tokens copy karo, `k` tak, text pehle khatam ho to kam. Kisi `n` ki jagah na mile to draft khaali.
3. **Check.** Draft ko `answer` ke baaki hisse se shuru se compare karo. Tokens pehle alag token tak, ya `answer` poora hone tak, accept hote hain.
4. **Ek aur.** Phir bhi kuch baaki ho to wahi call `answer` ka agla token bhi likhti hai.

Accept hue tokens aur extra token text me judte hain.

**`run_with_copies(prompt, answer, most, k)` likho.** Dono token lists 1-D integer arrays hain. Teen whole numbers return karo: calls, accept hue tokens, aur draft hue tokens (har draft ka har token, `answer` ke ant ke paar wale bhi).
