## Samasya

**Un labels ko gino jinhe rule `p` poora dhak leta hai.**

```text
Input    Output
s?l*     3
5
silk
sal
wool
salwar
sl
```

Rule maangta hai `s`, koi ek letter, `l`, aur phir kuch bhi. `silk`, `sal` aur `salwar` aisa karte hain, to jawab 3 hai.

## Samasya samjho

- `?` hamesha ek letter leta hai.
- `*` ek bhi letter na le, ye bhi chalta hai.
- Rule ko poora label khatam karna hai.

> **Note:** Sirf shuruaat sahi hone wala label nahi ginte, jab tak rule `*` par khatam na ho.

## Hal tak pahuncho

### Example 1: ek star jise letters lautane padte hain

Rule `*an` aur label `banana` lo. Star `banana` ko kisi bhi jagah tak dhak sakta hai, par phir `an` ko bilkul ant me hona hai. Label `na` par khatam hota hai, to fit nahi. `banan` hota to fit hota.

**Kyun ye example?** Jo greedy star letters lekar peeche nahi dekhta, wo aise cases galat karta hai.

### Brute force

Har star ke liye khaali, ek letter, do letters waghera aazmao. Chhe stars aur 200 letters ke label par ye arabon koshishein hain.

### Optimal

Ek row rakho jahan `row[j]` batata hai ki ab tak padhe nishaan pehle `j` letters dhakte hain. Letter ya `?` har true jagah ko ek kadam aage le jaata hai. `*` pehli true jagah ke baad sab ko true kar deta hai. Har label par rule ki lambaai guna label ki lambaai lagti hai.

## Code likho

Input padho, `countFits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-label-rule-matches-run]]

Time complexity O(|p| · total letters) hai aur extra space O(longest label) hai.

Aam galti: bhoolna ki star khaali ho sakta hai, ya sirf shuruaat milne par maan lena.

**Table me star bas row par chalta hua OR hai.**
