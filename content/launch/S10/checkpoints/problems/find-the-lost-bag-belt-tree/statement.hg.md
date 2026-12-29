Search ka aisa order chuno ki found times ka weighted sum sabse chhota ho.

- `n` junctions ek tree hain. Junction `1` office hai. Har doosra junction `i` `p[i]` se ek belt se latakta hai jis par chalne me `len[i]` seconds, dono taraf.
- Junction `i` check karne me `check[i]` seconds. Bag wahan `weight[i]` cases me milta hai.
- Tracer second 0 par office se shuru karti hai. **Junction par pehli baar pahunchte hi pehle use check karti hai.**
- `p[i]` se `i` utarne ke baad wapas tabhi chadh sakti hai jab `i` aur neeche sab check ho jaaye. Har junction par belts ka kram wo chunti hai.
- `found[i]` wo second hai jab junction `i` ka check khatam ho.

**Saare junctions par `weight[i] × found[i]` ke sum ki sabse chhoti value batao.**

Function `leastTotal(n, weight, check, parent, len)` likho (Python aur C me: `least_total`).
