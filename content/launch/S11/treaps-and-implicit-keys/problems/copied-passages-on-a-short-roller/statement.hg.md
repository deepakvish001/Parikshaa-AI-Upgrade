Scroll signs ki ek row hai, har sign ka weight `0` se `9` tak, aur usme zyada se zyada `cap` signs aa sakte hain. Do tarah ke kaam hain:

- `1 l r p`: jagah `l` se `r` ke signs ki ek **copy** likho, aur copy ko pehle `p` signs ke theek baad rakho. Asli apni jagah rehta hai (`p` uske andar bhi ho sakta hai; copy pehle wale passage ki hai). Agar ab `cap` se zyada signs hain, to **shuruaat se** signs tab tak kaato jab tak theek `cap` na bachein.
- `2 l r`: jagah `l` se `r` ke signs ka total weight batao.

**Kind `2` ke har kaam ka jawab do.** Function `wrappedScroll(a, cap, ops)` likho (Python aur C me: `wrapped_scroll`) jo totals kram se lautaye.
