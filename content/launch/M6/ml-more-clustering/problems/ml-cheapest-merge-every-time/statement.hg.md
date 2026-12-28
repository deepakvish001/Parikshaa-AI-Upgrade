Ek chai company shuru mein har stall ko apna alag group maanti hai. Har shaam wo **do** groups ko jod kar ek banati hai, jab tak ek hi group na bache.

Group $G$ ka **spread** uske stalls ki apne centre $c_G$ (stalls ka mean) se squared distance ka sum hai:

$$W(G) = \sum_{x \in G} \|x - c_G\|^2$$

$A$ aur $B$ ko jodne ki **cost** ye hai ki kul spread kitna badhta hai:

$$\text{cost}(A, B) = W(A \cup B) - W(A) - W(B)$$

**`cheapest_merges(X)` likho.** `X` shape `(n, d)` ka integer array hai, har row ek stall. Stall `i` group `i` hai. Pehla jod group `n` banata hai, agla `n + 1`, aur aise hi aage. Har shaam sabse kam cost wala pair jodo.

**Ties.** Jin pairs ki cost sabse kam cost se zyada se zyada `0.000001` upar hai, wo sab barabar maane jaate hain. Pair ko `(a, b)` likho jahan `a < b`; sabse chhota `a` lo, phir sabse chhota `b`.

`n - 1` tuples `(a, b, cost, size)` ki list return karo, jahan `size` naye group ke stalls ki ginti hai. `X` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
