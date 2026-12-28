## Samasya

**Har shabd aur har tag ke liye un sab taggings ka kul chance nikaalo jo wahan wahi tag deti hain.**

```text
Input       Output
1           2.340753
2 2         0.807490 0.192510
0.00 0.00   0.192510 0.807490
0.00 0.00
0.00 2.00
0.00 0.00
0.00 0.00
0.00 0.00
```

Extra 2 sirf tagging 01 ko milta hai. Uska weight e^2 pehle shabd par tag 0 aur doosre par tag 1 ko jaata hai, isliye dono 0.807490 tak pahunchte hain.

## Samasya samjho

- `trans[a, b]` tag `a` ke baad tag `b` ke liye hai; kram zaroori hai.
- Jawab ki har row ka jod 1 hai.
- log Z natural log hai aur dono sign mein bada number ho sakta hai.

> **Note:** Akeli sabse achhi tagging yahan galat raah dikha sakti hai. Kai kamzor taggings kisi shabd par ek doosre tag par sehmat ho sakti hain.

## Hal tak pahuncho

### Example 1: do weights haath se

Maan lo ek tag par khatam hone wali shuruaaton ke weight 3 aur 5 hain, shabd ka apna score jod kar, aur ant ke weight 2 aur 1. Guna 6 aur 5 hai, isliye Z = 11 aur chances 6/11 aur 5/11, jabki doosri shuruaat bhaari thi.

**Kyun ye example?** Isse dikhta hai ki baad ke shabd chunaav palat sakte hain.

### Brute force

Saari taggings likho aur unke weight jodo. Das tags aur 20 shabdon par hi 10^20 taggings ho jaati hain.

### Optimal

Ek jagah se guzarne wali saari taggings shuruaat guna ant hain. Left table har row pichhli row se K² steps mein leti hai, aur right table yahi ant se karti hai. Dono mein log hain, aur har jod pehle apni sabse badi entry bahar nikaalta hai. Left plus right minus log Z hi chance ka log hai.

## Code likho

Input padho, `tag_chances` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T · K^2) hai aur extra space O(T · K) hai.

Aam galti: Shabd ka apna score dono tables mein gin lena. Wo theek ek hi table mein hona chahiye.

**Pehle wala jodo, baad wala jodo, aur dono ko milne do.**
