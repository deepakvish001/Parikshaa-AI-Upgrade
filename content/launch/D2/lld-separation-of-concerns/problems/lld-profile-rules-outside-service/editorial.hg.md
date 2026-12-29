## Samasya

**Service ko kisi bhi niyamon ki list ke saath chalne do, aur dekhne aur rakhne ko alag rakho.**

```text
Input               Output
8                   short-name
name 3 8            too-young
age 18              ok
open                short-name too-young
check om 20 pune    1 asha
save asha 17 pune
save asha 18 pune
save om 15 kochi
stored
```

Har baar dono niyamon se poocha jaata hai. 2 letters ka name aur 15 ki age do words dete hain. Sirf 18 wali asha paas hoti hai aur store hoti hai.

## Samasya samjho

- Ek `Rule` ek limit aur ek word jaanta hai.
- `ProfileService` jaanti hai kab store karna hai, par koi limit nahi.
- `ProfileStore` jaanta hai profile kaise rakhni hai, par ye nahi ki wo sahi hai ya nahi.

> **Note:** `check` aur `save` niyamon par ek hi tarah chalte hain. `put` ka call sirf `save` mein hai.

## Hal tak pahuncho

### Example 1: bade students ka hostel

Niyam hain age 21 aur city pune, aur service khulti hai. Kochi ka 19 saal ka banda `too-young wrong-city` paata hai, aur kuch store nahi hota. Phir program apni list mein name ka niyam jodta hai. Pune ka 22 saal ka om ab bhi `ok` paata hai, kyunki khuli service ke do hi niyam hain.

**Kyun ye example?** Baad mein aaya niyam dikhata hai ki service ke paas apni list hai ya program ki.

### Brute force

`if` wali lines `save` mein hi chhodo aur har hostel ke liye setting jodo. Teesre hostel ko city ka niyam chahiye, aur service phir kholni padti hai. Ek limit test karne ke liye bhi store chahiye.

### Optimal

Har `if` ko `problem(profile)` wali ek class do. Service list copy karti hai, har niyam se poochti hai aur words jama karti hai. `save` ek faisla jodta hai: list khaali ho tabhi store karo. Naya niyam matlab nayi class, aur service waisi hi rehti hai.

```text
   «interface» Rule                 «interface» ProfileStore
     problem(profile)                 put(profile)
      ^    ^    ^    \                /        ^
      |    |    |     \ 0..*       1 /         |
      |    |    |      ProfileService     the program's store
      |    |    |      check, save
      |    |    |
      |    |    CityRule (the program's)
      |    AgeRule
      NameRule
```

## Code likho

Ek `ProfileService` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) for a question hai aur extra space O(r) hai.

Aam galti: Store ka call usi method mein daalna jo check karta hai. Ek line bachti hai, aur phir jo form sirf problems dikhana chahta hai wo store bharne lagta hai.

**Niyam batate hain kya galat hai, service batati hai aage kya hoga.**
