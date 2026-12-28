## Samasya

**Table aur suffix rules se har word ko root tak kaato, phir galti se jude pairs aur na mil paaye pairs gino.**

```text
Input         Output
1             coat coat light light kapd kapda joota joota
8 1 4 3       1 0.040000 1 0.333333
coats 1
coating 2
lightings 3
lighting 3
kapdon 4
kapda 4
joote 5
joota 5
joote joota
s -
ing -
on -
e -
```

`coats` aur `coating` dono `coat` bante hain jabki group alag hain: 25 mein 1 pair. `kapdon` banta hai `kapd` par `kapda` waise hi rehta hai: 3 mein 1 pair.

## Samasya samjho

- Har cut ke baad table se dobara poochha jaata hai, par uska jawab aakhri hai.
- Sabse lamba suffix sirf un rules mein se chuna jaata hai jo `m` letters chhodte hain.
- Dono shares mein line ke neeche alag number hai.

> **Note:** Dono galtiyan ek doosre ke ulat kheenchti hain. Zyada rules aur chhota `m` `under` ghatate hain aur `over` badhate hain.

## Hal tak pahuncho

### Example 1: khilone ki dukaan ke chaar words

Words `cars`, `car` (group 1), `caring`, `care` (group 2), rules `s`, `ing`, `e`, sabka `new` khaali, `m` 3. Chaaron `car` bante hain. Ek group ka koi pair alag nahi, isliye `under` 0 hai. Alag groups ke chaaron yaani 4 pairs jud gaye, isliye over share 1 hai.

**Kyun ye example?** Isme dono galtiyan ek ek baar dikhti hain, aur ek word jise do rounds chahiye.

### Brute force

Har pair ko milao. 20,000 words par ye 200 million pairs hain, seedhe loop ke liye bahut zyada.

### Optimal

Rules ko dictionary mein rakho aur word ke ant ko lambe se chhote tak aazmao, us sabse lambe se shuru karke jo `m` letters chhodta hai. Pairs ke liye, `c` barabar labels `c(c − 1)/2` dete hain. Ise groups, roots aur dono ke saath ke liye gino. Aakhri number sahi pairs hain, isliye `over` root pairs minus wo hai aur `under` group pairs minus wo.

## Code likho

Input padho, `root_quality` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · L · S) hai aur extra space O(n + r + q) hai.

Aam galti: Pehle sabse lamba milne wala suffix lena aur `m` baad mein dekhna. Tab fit hone wala chhota suffix kabhi aazmaya hi nahi jaata.

**Jo pairs dono labels par sehmat hain, wo baaki pairs ke baare mein sab bata dete hain.**
