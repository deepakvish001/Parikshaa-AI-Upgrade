Bus company ki desk wahi sawaal baar baar sunti hai. Wo chahti hai ki har jawab sirf ek baar nikala jaaye.

**Decorator `memo` likho.** Jo function wo return karta hai wo kitne bhi positional arguments leta hai (sab integers). Agar decorated function unhi arguments ke liye pehle value **return** kar chuka hai, to function dobara chalaye bina wahi value do. Warna use chalao aur value yaad rakho.

- Har decorated function apne jawab alag yaad rakhta hai.
- Arguments ka order matter karta hai.
- `0` jaisi value bhi baaki jawabon jaisa jawab hai.
- Jo call raise kare wo yaad nahi rakhi jaati: agli aisi call function phir chalati hai.

Program teen functions decorate karta hai, `ways(n)`, `fare(a, b)` aur `bay(n)`. `ways` khud ko call karta hai. Har function ka har asli run gina jaata hai aur ginti print hoti hai, to zyada baar chalana pakda jaata hai. `functools.lru_cache` ya `functools.cache` mat use karo.
