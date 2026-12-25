## Samasya

**Kai tables ek hi trains ko kaise dikhayein, ki har badlav sirf ek pointer ko chhue?**

```text
Input         Output
2 4           2 DURONTO 2
RAJ DURONTO   1 RAJ 1
P 1 2         2 DURONTO 2
S 1
I 1
S 2
```

`P 1 2` screen 1 mein `&platform[1]` rakhta hai. Index ki entry 1 ko kisi ne nahi chhua, wo ab bhi platform 1 dikhati hai.

## Samasya samjho

- Card par letters hain; `platform[i]` mein card ka address hai.
- Screen ya index entry mein ek `platform[i]` ka address hai, isliye do level follow karne padte hain.
- Print hua card number batata hai ki pointers hile ya letters.

> **Note:** index sirf `A` line par sort hota hai; baad ke swaps uska dikhaya naam badalte hain, order nahi.

## Hal tak pahuncho

### Example 1: ek swap do screens par

Screens 1 aur 2 dono mein `&platform[0]` hai, jahan card `UP` khada hai, aur platform 2 par `DN` hai. `swap_trains` `platform[0]` aur `platform[1]` badalta hai. Kisi screen mein kuch nahi likha gaya, phir bhi dono ab `DN` dikhati hain, kyunki wo `platform[0]` dekhti hain.

**Kyun ye example?** ek table ka ek badlav har view tak ek saath pahuncha.

### Brute force

Har jode ko compare karke index sort karo, jaise bubble sort. 20000 platforms par har `A` line ke liye 200 million comparisons hote hain.

### Optimal

Socho kaunsa object badalna hai aur uska address lo. Trains ke liye wo do `char *` values hain, to function ko `char **` milta hai. Screens ke liye `char **` values hain, to `char ***`. Swap ek value bachata hai, phir dono likhta hai. Index ke liye entries ke array par `qsort` chalao, element size `sizeof *index`. Comparator ko do entries ke addresses milte hain, to ek step se `char **` aur doosre se naam milta hai. Barabar naam addresses `a` aur `b` se lagte hain, jo ek hi array mein hain.

## Code likho

Input padho, `sort_index` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per sort, O(1) per other line hai aur extra space O(n) hai.

Aam galti: `strcpy` se letters badalna: naam sahi dikhte hain, par cards hile hi nahi.

**Function ke andar koi cheez badalni ho to uska address do, uska type pehle se kuch bhi ho.**
