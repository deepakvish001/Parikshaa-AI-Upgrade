Ek bada language model har call mein ek token likhta hai. Text aksar khud ko dohrata hai, isliye hum text se copy karke kai tokens ka **andaza** laga sakte hain aur ek hi call se sab check karwa sakte hain. Yahan model simulated hai: `answer` mein wahi tokens hain jo wo `prompt` ke baad likhta.

Text `prompt` se shuru hota hai. Jab tak `answer` ka kuch hissa baaki hai, ek **call** ye karti hai:

1. **Peeche dekho.** `n = most` lo, phir `most - 1`, aise `1` tak. Text ke aakhri `n` tokens lo aur wo **sabse baad wali** pehle ki jagah dhoondo jahan yahi `n` tokens hain. Pehle ki jagah aakhri `n` tokens se pehle shuru hoti hai; dono overlap kar sakte hain. Jis pehle `n` par aisi jagah mile, wahin ruko.
2. **Draft.** Us jagah ke baad wale tokens copy karo, zyada se zyada `k`, text pehle khatam ho to kam. Kisi `n` par jagah na mile to draft khaali hai.
3. **Check.** Draft ko `answer` ke baaki hisse se shuru se milao. Pehle alag token tak, ya `answer` poora hone tak, tokens accept hote hain.
4. **Ek aur.** Agar kuch abhi bhi baaki hai, to wahi call `answer` ka agla token bhi likhti hai.

Accept hue tokens aur wo extra token text mein jud jaate hain.

**`run_with_copies(prompt, answer, most, k)` likho.** Dono token lists 1-D integer arrays hain. Teen whole numbers return karo: calls, accept hue tokens, aur draft hue tokens (har draft ka har token, `answer` ke ant se aage wale bhi).
