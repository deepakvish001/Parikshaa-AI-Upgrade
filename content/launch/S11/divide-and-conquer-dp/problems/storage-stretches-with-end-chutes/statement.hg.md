`n` anaaj ke bins ek line me hain; bin `i` me `w[i]` quintal hai. Line ko theek `k` **sections** me baanto, har section lagataar, non-empty bins ka, aur har bin ek me.

Har section ko **ek** chute milta hai, sirf uske **sabse left** ya **sabse right** bin par. Section ka saara anaaj wahan tak dhakela jaata hai. Ek quintal ko ek bin aage dhakelne ka `1` rupaya lagta hai, to bin `i` ka kharcha `w[i]` guna chute bin `s` tak ki doori `|i - s|` hai.

**Sections aur har section ka chute side aise chuno ki total kharcha sabse kam ho.**

Function `leastMoving(n, k, w)` likho (Python aur C me: `least_moving`) jo ye kharcha lautaye.
