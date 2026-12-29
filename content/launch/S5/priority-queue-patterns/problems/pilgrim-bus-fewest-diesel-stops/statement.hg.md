Ek bus km 0 se km `D` jaati hai. Shuru me tank me `f` litre diesel hai aur wo **har km me theek 1 litre** jalati hai; tank kabhi full nahi hota. `n` pumps hain: pump `i` km `x[i]` par hai aur `g[i]` litre deta hai. Stop karne par saare `g[i]` litre ek saath milte hain.

**Har trip ke liye km `D` tak pahunchne ke liye kam se kam pump stops print karo, ya pahunch na sake to `-1`.**

- Theek pump par tank khaali ho to bhi bus pump tak pahunch gayi hai aur bhar sakti hai.
- Khaali tank ke saath km `D` pahunchna theek hai.
- `f` pehle se kam se kam `D` ho to jawab `0`.
- Pumps road ke order me diye hain, aur do ek hi km par nahi.

`t` trips hain. Ek trip ke liye `fewestStops(D, f, x, g)` function likho (Python aur C me: `fewest_stops`). Trip me `10^5` pumps ho sakte hain, isliye pumps chunne ke saare tareeke try karna bahut slow hai.
