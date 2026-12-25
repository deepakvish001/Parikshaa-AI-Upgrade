Dam ke paas `n` anaaj ke bins ek line me khade hain. Bin `i` me `w[i]` quintal hai. Line ko theek `k` **sections** me baantna hai: har section bins ka ek lagataar, non-empty hissa hai, aur har bin kisi ek section me hai.

Har section ko **ek** chute milta hai, aur wo sirf section ke **sabse left** bin ya **sabse right** bin par ban sakta hai. Section ka saara anaaj uske chute tak dhakela jaata hai. Ek quintal ko ek bin aage dhakelne ka `1` rupaya lagta hai, to bin `i` ka kharcha `w[i]` guna chute bin `s` tak ki doori `|i - s|` hai.

**Sections aur har section ka chute side aise chuno ki total kharcha sabse kam ho.**

Function `leastMoving(n, k, w)` likho (Python aur C me: `least_moving`) jo ye kharcha lautaye.
