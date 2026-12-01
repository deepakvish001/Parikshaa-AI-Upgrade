**C++:**

- Duplicates chhodte waqt bound pehle rakho: `while (l < r && a[l] == a[l+1]) l++;`. `&&` pehle false hisse par ruk jaata hai, to `a[l+1]` tabhi padha jaata hai jab wo array ke andar ho.
- Indexes ke liye `int` use karo, `size_t` nahi. `size_t r = a.size() - 1` ke saath khaali vector ek bahut bada `r` deta hai. Aur 0 se `r--` -1 ki jagah ghoom kar bahut bada number ban jaata hai. Isi tarah `size_t l = 0` ke saath `l - 1` underflow hota hai.
- 10^9 tak ki 2 values ka jod `int` me bas fit hota hai. 3 values ke jod, ya badi values, ko `long long` chahiye.

**Java:**

- Primitive array sort karo: `Arrays.sort(int[])` ya `Arrays.sort(long[])`. Ye boxed `ArrayList<Integer>` se kaafi tez hai.
- Triplets ke liye laakhon chhoti lists wali `List<List<Integer>>` dheemi hai aur bahut memory leti hai. Agar sirf print karna hai, to unhe `StringBuilder` me likho. Rakhna hai to `int[][]` use karo.
- Pairs ko `long` me gino. Pairs ki ginti lagbhag n^2/2 ho sakti hai, jo `n` 65536 se upar hote hi 2^31 - 1 paar kar jaati hai.

> **Note:** Dono bhashaon me apna loop khaali array aur 1 element par jaancho. Pointer loop bilkul nahi chalna chahiye.
