Us binary search mein **bug dhoondho** jo wo pipeline stage dhoondhta hai jahan do pipelines pehli baar alag hoti hain.

Purani aur nayi pipeline dono mein `n` stages hain, 1 se `n`. Dono same raw text padhti hain (stage 0), aur stage `n` ke outputs alag hain. Kisi stage par outputs alag ho gaye to baad ke har stage par alag rehte hain. Kuch stages aisa kuch nahi likhte jo compare ho sake. Har comparison mein ek ghanta lagta hai.

**`blame(n, ask)` ko aise kaam karna chahiye.** `ask(stage)`, 0 se `n` tak ke stage ke saath, `"same"`, `"different"`, ya `"skip"` (compare nahi ho sakta) deta hai. `(good, bad)` return karo:

- `good` wo **aakhri** comparable stage hai jo `"same"` deta hai; 1 se aage aisa koi na ho to 0.
- `bad` wo **pehla** comparable stage hai jo `"different"` deta hai.

To dono ke beech ka har stage `"skip"` deta hai. Stages 0 aur `n` hamesha compare ho sakte hain.

**Limit.** Jo stages compare nahi ho sakte unki ginti $s$ ho (function ko $s$ nahi bataya jaata), to ek case mein zyada se zyada

$$\lceil \log_2 n \rceil + s + 2$$

sawaal allowed hain, repeat wale bhi ($\lceil \cdot \rceil$ upar round karta hai). Ek bhi zyada, aur program `Too many questions` print karke ruk jaata hai.

**Kya dikhta hai.** Jab har stage compare ho sakta hai, tool hamesha sahi hai. Ek pipeline par usne end ke paas wale stage ko dosh diya, jabki bahut pehle ka stage pehle se alag tha.

**Dhoondho kya galat hai aur `blame` theek karo.** Baaki program sahi hai.
