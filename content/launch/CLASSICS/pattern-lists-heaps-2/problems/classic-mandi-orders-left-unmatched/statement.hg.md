Buy aur sell orders ko aate hi match karo, aur batao kitna bacha reh gaya. `n` orders ek ek karke aate hain. Order `i` **buy** (`B`) ya **sell** (`S`) hai, saath me har kilo ka daam aur kilo ki ginti.

- Naya buy order intezaar wale sabse **kam** daam ke sell order se milta hai, agar wo daam buyer ke daam se zyada na ho.
- Naya sell order intezaar wale sabse **zyada** daam ke buy order se milta hai, agar wo daam seller ke daam se kam na ho.

Ek match me utne kilo bikte hain jitne dono taraf maujood hain. Naya order tab tak match karta hai jab tak uske kilo bache hain aur aisa order maujood hai. Phir bache kilo intezaar karte hain.

**Saare orders ke baad batao ki buy aur sell milakar kul kitne kilo abhi bhi intezaar me hain.**

Function `unmatchedKilos(kind, price, kilos)` likho (Python aur C me: `unmatched_kilos`) jo ye total lautaye.
