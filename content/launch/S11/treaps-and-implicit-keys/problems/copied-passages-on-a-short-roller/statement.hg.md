Conservation room ka ek scroll signs ki ek row hai. Har sign ka weight `0` se `9` tak hai. Scroll ek aise roller par lipta hai jo zyada se zyada `cap` signs rakh sakta hai. Ek lekhak do tarah ke kaam karta hai:

- `1 l r p`: jagah `l` se `r` ke signs ki ek **copy** likho, aur copy ko pehle `p` signs ke theek baad sil do. Asli passage apni jagah rehta hai (`p` uske andar bhi ho sakta hai; copy silne se pehle wale passage ki hai). Agar ab scroll me `cap` se zyada signs hain, to **shuruaat se** signs tab tak kaate jaate hain jab tak theek `cap` na bachein.
- `2 l r`: jagah `l` se `r` ke signs ka total weight batao.

**Kind `2` ke har kaam ka jawab do.** Function `wrappedScroll(a, cap, ops)` likho (Python aur C me: `wrapped_scroll`) jo totals kram se lautaye.
