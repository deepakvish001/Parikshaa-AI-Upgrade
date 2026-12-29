Hamesha wo do groups jodo jinke milne se total spread sabse kam badhe, aur poori hierarchy banao.

Group $G$ ka **spread** uske stalls ki unke mean $c_G$ se squared distances ka jod hai:

$$W(G) = \sum_{x \in G} \|x - c_G\|^2$$

$A$ aur $B$ jodne ka **cost** hai

$$\text{cost}(A, B) = W(A \cup B) - W(A) - W(B)$$

**`cheapest_merges(X)` likho.** `X` `(n, d)` shape ka integer array hai, har row ek stall. Stall `i` group `i` hai; pehla jod group `n` banata hai, agla `n + 1`, aur aage, jab tak ek group na bache. Har baar sabse chhote cost wala joda jodo.

**Ties.** Sabse chhote se zyada se zyada `0.000001` upar wale jode barabar. Joda `(a, b)` likho, `a < b`; sabse chhota `a`, phir sabse chhota `b` lo.

**`n - 1` tuples `(a, b, cost, size)` ki list return karo**, `size` naye group ke stalls ki ginti. `X` mat badalna.
