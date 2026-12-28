## Samasya

**0 aur 1 ki do rows se nikaalo ki baadal wale dinon mein baarish ka hissa kitna hai aur baarish wale dinon mein baadal ka hissa kitna.**

```text
Input             Output
1                 0.500000 0.666667
8
1 1 1 0 1 0 0 0
1 0 1 0 0 0 0 1
```

Do dinon mein dono nishaan hain. Baadal wale din 4 hain aur baarish wale 3, isliye jawab 2/4 aur 2/3 hain.

## Samasya samjho

- Bar ke baad wali shart batati hai ki kaunse din rakhne hain; baaki saare din chhod do.
- Dono jawabon mein upar wahi din hain jinmein dono nishaan hain.
- Rakhne ke liye koi din na ho to jawab `-1` hai, 0 nahi. 0 ka matlab hota "aisa kabhi nahi hota", jo hume pata nahi.

> **Note:** Log in do dishaon ko aksar mila dete hain. "Zyadatar baarish wale dinon mein baadal hote hain" ka matlab ye nahi ki "zyadatar baadal wale dinon mein baarish hoti hai".

## Hal tak pahuncho

### Example 1: June ke das din

Maan lo 8 din baadal wale hain, 2 baarish wale, aur baarish wale dono din baadal wale bhi hain. Baadal diye hon to baarish 2/8 = 0.25. Baarish di ho to baadal 2/2 = 1.

**Kyun ye example?** Wahi do din ek disha mein 0.25 dete hain aur doosri mein 1, isliye farq saaf dikhta hai.

### Brute force

Baadal wale dinon ke baarish nishaan ek nayi list mein likho aur usme 1 ka hissa nikaalo. Phir ulti disha mein yahi karo. "Given" word ka matlab yahi hai, step by step.

### Optimal

List ki zaroorat nahi. Ek hi baar mein baadal wale din, baarish wale din aur dono wale din gino. NumPy mein 0 aur 1 ka sum hi ginti hai, aur do conditions ka `&` dono wale din mark karta hai. Phir 0 check karke do baar divide karo.

## Code likho

Input padho, `rain_and_cloud` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: Saare dinon se divide karna. Wo baadal aur baarish ke saath hone ka chance hai, ek chhota number jo doosre sawaal ka jawab hai.

**Pehle bar ke baad wala hissa padho: usi ginti se divide karna hai.**
