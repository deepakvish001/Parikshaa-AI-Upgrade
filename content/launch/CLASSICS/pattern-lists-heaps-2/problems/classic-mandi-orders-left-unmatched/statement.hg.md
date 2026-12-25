Mandi ka ek desk tamatar ke orders leta hai. `n` orders ek ek karke aate hain. Order `i` ya to **buy** (`B`) hai ya **sell** (`S`), saath me har kilo ka daam aur kilo ki ginti.

- Naya buy order intezaar kar rahe sabse **kam** daam wale sell order se milta hai, agar wo daam buyer ke daam se zyada na ho.
- Naya sell order intezaar kar rahe sabse **zyada** daam wale buy order se milta hai, agar wo daam seller ke daam se kam na ho.

Ek match me utne kilo bikte hain jitne dono taraf maujood hain. Naya order tab tak match karta rehta hai jab tak uske kilo bache hain aur aisa order maujood hai. Phir bache hue kilo desk par intezaar karte hain.

**Saare orders ke baad batao ki buy aur sell milakar kul kitne kilo abhi bhi intezaar me hain.**

Function `unmatchedKilos(kind, price, kilos)` likho (Python aur C me: `unmatched_kilos`) jo ye total lautaye.
