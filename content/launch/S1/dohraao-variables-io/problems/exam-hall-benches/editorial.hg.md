## Samasya

**`n` students (1 ≤ n ≤ 10^6) ek bench par 3 baithte hain, aur ek room me 20 benches aati hain. Chahiye benches chhapo, phir chahiye rooms.**

```text
Input:  100
Output: 34
        2
```

Saadha poore number wala division kaatta hai. Yahan humein ulta chahiye: aadhi bhari bench bhi bench hai, isliye humein **upar** round karna hai. Abhi `if` nahi hai, isliye tool hai ceil trick `(a + b − 1) / b`. Hum ise do baar use karte hain, ek baar benches ke liye aur ek baar rooms ke liye.

## Samasya samjho

**Input.** Ek poora number `n`. Starter ne ise pehle hi `int` me padh liya hai.

- Kya `n` 1 ho sakta hai? **Haan.** 1 student ko bhi 1 bench aur 1 room chahiye.
- Kya `n` 3 ka multiple ho sakta hai? **Haan.** Tab har bench poori bhari hai, aur koi extra bench nahi.
- Jawab kitne bade ho sakte hain? Zyada se zyada 333334 benches aur 16667 rooms. `n + 2` zyada se zyada 1000002 hai. Sab kuch `int` me fit hota hai.

**Output.** 2 lines: benches, phir rooms. `100` ke liye ye `34` aur `2` hai.

**Process.** Pehle students ko benches me badlo, upar round karke. Phir un benches ko rooms me badlo, phir se upar round karke.

> **Note:** Poore numbers `a ≥ 0` aur `b ≥ 1` ke liye, `(a + b − 1) / b` upar round kiya hua `a / b` hai. `b − 1` jodna kisi bhi bache hisse ko `b` ke agle multiple ke paar dhakel deta hai, par ye itna chhota hai ki exact multiple ko aage nahi dhakelta.

## Hal tak pahuncho

Chalo kuch students ko haath se bithate hain.

**Udaharan 1:** `100` → `34` aur `2`

Kyun ye example? Ye pehla sample hai. 33 benches 99 students bithati hain, aur 100th student ko 34th bench chahiye. Trick se: (100 + 2) / 3 = 102 / 3 = 34. Phir 34 benches 1 poora room aur 14 aur banati hain, isliye (34 + 19) / 20 = 53 / 20 = 2 rooms.

**Udaharan 2:** `60` → `20` aur `1`

Kyun ye example? Ye doosra sample hai, aur kuch bhi aadha bhara nahi. (60 + 2) / 3 = 62 / 3 = 20, kyunki 62 abhi bhi 63 se kam hai. Phir (20 + 19) / 20 = 39 / 20 = 1. Ye wo case hai jahan laaparwahi wala "+1" galat ho jaata hai.

**Udaharan 3:** `61` → `21` aur `2`

Kyun ye example? Udaharan 2 se 1 student zyada. 61st student ko 21st bench chahiye, aur wo 1 bench poora naya room khulwati hai. `n` me chhota sa badlav dono jawab badal sakta hai.

**Udaharan 4:** `1` → `1` aur `1`

Kyun ye example? Sabse chhota input. (1 + 2) / 3 = 1 aur (1 + 19) / 20 = 1. Trick ke bina poore number wala division 0 benches deta, aur kisi ko seat nahi milti.

**Observations.**

- Rooms benches par depend karte hain, seedhe students par nahi. Isliye hum pehle benches nikaalte hain aur unhe dobara use karte hain.
- Dono steps alag `b` ke saath ek hi pattern hain: 3, phir 20.
- Code me `+ 2` aur `+ 19` ki jagah `+ 3 − 1` aur `+ 20 − 1` likhna dikhata hai ki numbers kahan se aaye. Dono roop ek hi jawab dete hain.

> **Note:** `n / 3 + 1` se upar round karna `100` par sahi dikhta hai, par ye tab bhi bench jod deta hai jab aakhri bench pehle se bhari ho. Upar round karte waqt hamesha ek exact multiple test karo, jaise `60`.

### Brute force

Maths library me decimal ceil hai. Hum ise checker ki tarah use kar sakte hain:

```text
benches <- ceil(n / 3.0)
rooms   <- ceil(benches / 20.0)
PRINT benches
PRINT rooms
```

`100` ke liye: 100 / 3.0 = 33.33…, isliye ceil 34 hai. Phir 34 / 20.0 = 1.7, isliye ceil 2 hai. Ye yahan chalta hai kyunki `n` chhota hai. Par C, C++ aur Java me ise cast chahiye, aur bahut bade numbers ke liye `double` thoda sa galat ho sakta hai. Isliye ye checker hi rehta hai, main tareeka nahi.

### Optimal

```text
READ n
benches <- (n + 3 - 1) / 3
rooms   <- (benches + 20 - 1) / 20
PRINT benches
PRINT rooms
```

2 poore number wale divisions. Na `if`, na decimals.

**Ek galat mod.** `benches = n / 3 + 1`. `100` ke liye ye 34 deta hai, jo theek lagta hai. Par `60` ke liye ye 21 deta hai, ek bench zyada, aur `1200` ke liye 400 aur 20 ki jagah 401 benches aur 21 rooms. "+1" tabhi sahi hai jab kuch bacha ho.

**Ek aur galat mod.** `rooms = benches / 20`. Ye kaatna hai, ceil nahi. `100` ke liye ye 1 room deta hai, aur 14 extra benches ke liye koi room hi nahi. `57` ke liye 19 benches hain aur ye 0 rooms deta hai. Aadha bhara room bhi room hai.

## Code likho

Submit se pehle ye check karo:

- Kya benches `(n + 3 − 1) / 3` hain, `n / 3` nahi aur `n / 3 + 1` nahi?
- Kya rooms benches se nikle hain, `(benches + 20 − 1) / 20` se?
- Kya order pehle benches, phir rooms hai, 2 lines me?
- Kya `60` `20` aur `1` chhaapta hai?
- Kya `1` `1` aur `1` chhaapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `100` par dry-run karte hain.

[[visual:exam-benches-dry-run]]

| Step | n | n + 2 | benches | benches + 19 | rooms |
|---|---|---|---|---|---|
| read | 100 | – | – | – | – |
| benches | 100 | 102 | 34 | – | – |
| rooms | 100 | 102 | 34 | 53 | 2 |

Phir `34` aur `2` chhapte hain. Haath se check karo: 34 benches 102 students bithati hain, 100 ke liye kaafi, aur 33 sirf 99 bithati. 2 rooms 40 benches rakhte hain, 34 ke liye kaafi, aur 1 room sirf 20.

**Time complexity (samay) kya hai?** O(1). 2 additions aur 2 divisions, `n` kitna bhi bada ho. Space O(1) hai: 3 `int` boxes.

**Dilchasp observations.**

- Kaatna ya ceil, ye kahani tay karti hai. "Kitne poore bore?" kaatna hai, jaise `rice-bags-and-loose` me. "Kitni benches taaki sab baith jaayein?" ceil hai.
- Trick ko `b ≥ 1` aur `a ≥ 0` chahiye. Negative numbers ke saath C, C++ aur Java 0 ki taraf kaatte hain, aur trick kaam karna band kar deti hai. Hamara `n` kabhi negative nahi.
- `+ b − 1` overflow kar sakta hai jab `a` apne type ke top ke paas ho. Yahan `n + 2` chhota hai, par 64-bit problem me iska dhyaan rakho.

**Aam galtiyan.**

- `n / 3 + 1`, jo 3 ke har multiple ke liye galat hai.
- `benches / 20`, jo aakhri room kho deta hai.
- C++ ya Java me int `n` ke saath `ceil(n / 3)`. Int division pehle kaatta hai, aur ceil ko pehle se poora number milta hai.
- Galat size ke saath rooms ko `n` se nikaalna, jaise `n / 20`, jo benches ki jagah har room ke students ginta hai.

> **Note:** Kisi bhi ceil ke liye achhi aadat: ek exact multiple aur uske theek baad wala number check karo. Yahan wo `60` (20 aur 1) aur `61` (21 aur 2) hain.

**Related problems.** `cricket-run-rate` balls ko overs me kaatne aur `%` se baantta hai. `rice-bags-and-loose` poore bore kaatne se ginta hai, jo is idea ka doosra hissa hai.

**Interview follow-up.** Kya hum benches chhod kar seedhe `rooms = (n + 60 − 1) / 60` likh sakte hain, kyunki ek room 60 students bithata hai? Haan. Poore numbers ke liye, pehle 3 se aur phir 20 se do baar upar round karna, 60 se ek baar upar round karne jaisa hi hai. `100` try karo: (100 + 59) / 60 = 2. Par line 1 ke liye humein benches phir bhi chahiye, aur 2-step roop kahani ke saath chalta hai, isliye check karna aasaan hai.

**Jab aadha bhara group bhi ginta hai, `(a + b − 1) / b` se upar round karo, aur ek exact multiple aur uske baad wala number test karo.**
