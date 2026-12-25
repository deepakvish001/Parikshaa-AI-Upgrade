`n` airports `n − 1` cargo lanes se aise jude hain ki kisi bhi do ke beech theek ek raasta hai. Airport `v` par `a[v]` crates pade hain. Lane `i` `u` aur `v` ko jodti hai aur raat me zyada se zyada `c` crates le ja sakti hai.

Ek airport ko **hub** chuna jaata hai. Saara cargo hub ki taraf jaata hai. Airport apne crates aur hub se door wale airports se aaye crates ikattha karta hai, aur utne aage bhejta hai jitne agli lane le ja sake. Baaki wahin reh jaate hain. Hub ka total uske apne crates plus us tak pahunche saare crates hain.

Raat shuru hone se pehle ground crew **ek lane chaudi** kar sakta hai (ya koi nahi): phir wo lane kitne bhi crates le ja sakti hai.

**Har airport ko hub maan kar batao ki use zyada se zyada kitna total mil sakta hai.** Har hub ek alag raat hai, aur lane ka chunaav bhi alag.

Function `bestArrivals(a, lanes)` likho (Python aur C me: `best_arrivals`) jo hubs `1` se `n` ke liye `n` numbers lautaye.
