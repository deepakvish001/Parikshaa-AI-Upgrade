Kuch shops ek hi review ko ek do words badal kar baar baar chipka deti hain. Unhe pakadne ke liye har review ko **pieces** mein kaata jaata hai: saath saath wale `k` characters ka har tukda, spaces bhi gine jaate hain. `k` se chhote review ka ek hi piece hai, poora review. Jo piece ek review mein do baar aaye wo **ek baar** gina jaata hai.

Piece sets $S$ aur $T$ wale do reviews ki asli samaanta ye hai:

$$J = \frac{|S \cap T|}{|S \cup T|}$$

Poore sets compare karna dheema hai, isliye har review ko `m` numbers ka chhota **signature** bhi milta hai. Taiyaar function `piece_number(piece, p)` piece ko 0 se $p - 1$ tak ke whole number $x$ mein badalta hai. Signature ki entry $i$ review ke saare pieces par sabse chhoti value hai:

$$\text{sig}_i = \min_{x} \; \big( (a_i \cdot x + b_i) \bmod p \big)$$

Samaanta ka jaldi wala andaaza un entries ka hissa hai jo `m` mein se dono signatures mein barabar hain.

**`copied_pairs(texts, k, a, b, p, need)` likho.** `texts` strings ki list hai; `a` aur `b` shape `(m,)` ke integer arrays hain. Un saare pairs `i < j` ke tuples `(i, j, estimate, J)` ki list return karo jinke signatures **kam se kam `need`** entries mein barabar hain, pehle `i` phir `j` ke kram mein. Reviews 0 se gine jaate hain. `J` khud pieces se nikalta hai, unke numbers se nahi.
