**Do functions likho jo badlein ki do pointers kahan point karte hain.** Ward mein `n` beds ek line mein hain, har ek par doses ki ginti. Nurses `A` aur `B` ke paas us bed ki count ka pointer hai jahan wo khadi hain. Shuru mein `A` bed 1 par aur `B` bed `n` par hai.

- `void next_bed(int **at, int *beds, int n)` pointer `*at` ko agle bed par le jaata hai. Bed `n` ke baad bed 1 aata hai.
- `void trade_places(int **a, int **b)` har nurse ko wahan point karwata hai jahan doosri karti thi. Dose counts nahi badalni chahiye.

Likha hua `main` commands padhta hai, doses deta hai aur batata hai ki nurses kahan hain.
