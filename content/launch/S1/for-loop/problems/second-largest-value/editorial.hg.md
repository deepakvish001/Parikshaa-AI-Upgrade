## Samasya

**Leh me Tsering ka weather station `n` readings deta hai (1 ≤ n ≤ 10^5), har ek −10^9 se 10^9 tak ka poora number. Doosri sabse badi alag value chhapo, ya `NONE` agar saari readings ek jaisi hon. Ek loop aur 2 variables use karo.**

```text
Input:  5
        -4 7 2 7 5
Output: 5
```

Loop se sabse badi value dhoondhna ek pattern hai jo tum jaante ho: ek "ab tak ka best" rakho aur use update karo. Yahan hum aise 2 rakhte hain, top aur runner-up. Mushkil hissa hai updates ka order, aur top value ki copy ke saath kya karna hai.

## Samasya samjho

**Input.** Pehli line me `n` hai, aur starter ne use pehle hi padh liya hai. Doosri line me `n` readings hain. Unhe tum khud, ek ek karke, loop ke andar padhte ho.

- Kya `n` 1 ho sakta hai? **Haan.** Tab sirf ek value hai, doosri nahi, aur jawab `NONE` hai.
- Kya ek hi value kai baar aa sakti hai? **Haan.** `-4 7 2 7 5` me 7 do baar aata hai. "Alag" ka matlab hai value 7 ko ek hi baar gino. To doosri sabse badi 5 hai, 7 nahi.
- Kya har reading negative ho sakti hai? **Haan.** Jawab bhi negative ho sakta hai, jaise −5.
- Kya sum ya product aate hain? Nahi. Hum sirf numbers compare karte hain, aur har value `int` me aa jaati hai.

**Output.** Ek line: doosri sabse badi alag value, ya word `NONE`.

> **Note:** `NONE` sirf tab chhapta hai jab koi doosri alag value na ho. Aisa tab hota hai jab `n = 1` ho ya saari readings barabar hon.

## Hal tak pahuncho

2 box rakho: `first` (ab tak ki sabse badi) aur `second` (`first` se chhoti sabse badi value). Har reading `x` ke liye 3 cases hain:

1. `x > first`: `x` naya top hai. Purana top runner-up ban jaata hai: `second = first`, phir `first = x`.
2. `x < first` aur `x > second`: `x` naya runner-up hai: `second = x`.
3. Baaki sab (`x == first`, ya `x ≤ second`): kuch nahi badalta.

Loop se pehle dono box ko aisi start value chahiye jo har reading se chhoti ho. Readings kam se kam −10^9 hain, isliye hum `LOW = −1000000001` lete hain. Agar loop ke baad `second` abhi bhi `LOW` hai, to koi doosri value kabhi mili hi nahi.

**Udaharan 1:** `-4 7 2 7 5` → `5`

Kyun ye example? Ye pehla sample hai, aur isme top value ki copy hai. −4 `first` banta hai. 7 bada hai, to `second = −4` aur `first = 7`. 2 dono ke beech hai, to `second = 2`. Doosra 7 `first` ke barabar hai, to kuch nahi hota. 5, 2 aur 7 ke beech hai, to `second = 5`.

**Udaharan 2:** `-8 -8 -8` → `NONE`

Kyun ye example? Ye doosra sample hai. Pehla −8 `first` banta hai, aur `second` `LOW` hi rehta hai. Agli 2 readings `first` ke barabar hain, to kuch nahi badalta. Loop ke baad `second` abhi bhi `LOW` hai, to hum `NONE` chhaapte hain.

**Udaharan 3:** `9 9 4` → `4`

Kyun ye example? Top value lagatar do baar aati hai. Agar code `x > first` ki jagah `x >= first` use kare, to doosra 9 pehle 9 ko `second` me dhakel deta hai, aur code 9 chhaapta hai. `>` ke saath doosra 9 ignore hota hai, aur baad me 4 `second` banta hai.

**Udaharan 4:** `-5 -3` → `-5`

Kyun ye example? Saari values negative hain. Agar `first` aur `second` ko 0 se shuru karo, to koi reading kabhi 0 se badi nahi hoti, to box kabhi nahi badalte, aur code galat jawab deta hai. `LOW` se shuru karne par −5 top banta hai, phir −3 top aur −5 runner-up.

| Reading x | Case | first | second |
|---|---|---|---|
| −4 | naya top | −4 | LOW |
| 7 | naya top | 7 | −4 |
| 2 | naya runner-up | 7 | 2 |
| 7 | top ke barabar | 7 | 2 |
| 5 | naya runner-up | 7 | 5 |

**Observations.**

- Case 1 me order maayne rakhta hai: `first` badalne se **pehle** `first` ko `second` me copy karo. Ulta order purana top kho deta hai.
- Case 2 ka check `x < first` hi top ki copies ko `second` se bahar rakhta hai.
- Start value har mumkin reading se chhoti honi chahiye. 0 aisi nahi hai, kyunki readings negative ho sakti hain.

### Brute force

Copies hatane ke liye saari readings ek set me daalo, set ko bade se chhote sort karo, aur agar ho to 2nd item lo.

```text
READ n and the n readings
values ← the different readings, sorted from big to small
IF values has 2 or more items THEN PRINT values[2nd] ELSE PRINT "NONE"
```

Is par bharosa karna aasaan hai, aur Python ke set aur sort ke saath ye chhota hai. Par isme saari readings ki list aur ek sort chahiye, jo agle chapters me hain. 2 box wale loop ko koi list nahi chahiye.

### Optimal

```text
READ n
first ← LOW, second ← LOW
FOR i FROM 1 TO n:
    READ x
    IF x > first THEN
        second ← first
        first ← x
    ELSE IF x < first AND x > second THEN
        second ← x
IF second = LOW THEN PRINT "NONE" ELSE PRINT second
```

**Ek galat mod: `x >= first`.** Ye maasoom lagta hai, par tab top ki copy naya top gini jaati hai, aur purana top `second` me gir jaata hai. `9 9 4` par code 9 chhaapta hai. Problem alag value maangta hai, to copy se kuch nahi badalna chahiye.

**Ek aur galat mod: 0 se shuru karna.** `-5 -3` me kuch bhi kabhi 0 se bada nahi hota, to `second` 0 hi rehta hai, aur code −5 ki jagah `NONE` ya 0 chhaapta hai. Start value ko har asli reading se haarna chahiye.

> **Note:** `LOW` jaisa sentinel aisi value hai jo kabhi asli reading nahi ho sakti. Ye sirf isliye kaam karta hai kyunki problem ek neeche ki limit (−10^9) deta hai. Ise hamesha constraints se chuno, samples se nahi.

## Code likho

Submit karne se pehle ye check karo:

- Kya har reading loop ke andar padhte ho, kul `n` baar?
- Kya `first` aur `second` −10^9 se neeche ki value se shuru hote hain?
- Case 1 me kya `second = first`, `first = x` se pehle likha hai?
- Kya naye top ka test `x > first` hai, strict `>` ke saath?
- Kya runner-up test `x < first` aur `x > second` dono check karta hai?
- Kya `-8 -8 -8` par `NONE` chhapta hai, aur `9 9 4` par 4?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `-4 7 2 7 5` par code ka dry run karte hain.

[[visual:second-largest-dry-run]]

| Step | x | first | second |
|---|---|---|---|
| start | – | LOW | LOW |
| round 1 | −4 | −4 | LOW |
| round 2 | 7 | 7 | −4 |
| round 3 | 2 | 7 | 2 |
| round 4 | 7 | 7 | 2 |
| round 5 | 5 | 7 | 5 |

Loop ke baad `second` 5 hai, `LOW` nahi, to 5 chhapta hai.

**Time complexity (samay) kya hai?** O(n): ek loop, aur har round me zyada se zyada 2 comparisons. Brute force sort ki wajah se O(n log n) hai.

**Space complexity kya hai?** Loop ke liye O(1): bas `first`, `second` aur `x`. Brute force saari readings rakhta hai, O(n).

**Dilchasp observations.**

- Yahi idea 2 sabse chhoti values ke liye bhi chalta hai: har `>` ko `<` karo aur 10^9 se upar ki value se shuru karo.
- Agar problem kehta "doosri sabse badi, copies chalegi", to `9 9 4` par 9 aata, aur `>=` sahi hota. Word "alag" dhyan se padho.

**Aam galtiyan.**

- Naye top ke test me `>=`, to top ki copy `second` ban jaati hai.
- Runner-up test me `x < first` bhool jaana, wahi asar.
- `first` ko `second` me copy karne se pehle badal dena.
- 0 se shuru karna, jo negative readings par toot jaata hai.
- Doosri value na hone par `NONE` ki jagah `LOW` chhapna.

> **Note:** Har baar 3 shapes test karo: top value do baar, saari values barabar, aur saari values negative. Har ek alag galat version ko todta hai.

**Related problems.** `perfect-number-check` bhi loop me ek chalti value rakhta hai aur end me faisla karta hai. `best-single-trade` isi tarah "ab tak ki sabse kam price" rakhta hai, jab wo sabse achha profit dhoondhta hai.

**Interview follow-up.** 3rd sabse badi alag value kaise dhoondhoge? Ek teesra box jodo. Naya top `first` ko `second` me aur `second` ko `third` me dhakelta hai. Naya runner-up `second` ko `third` me dhakelta hai. `third` aur `second` ke beech ki value `third` ki jagah leti hai. In 3 me se kisi ki copy se kuch nahi badalta.

**`first` aur `second` rakho, dono ko har reading se neeche shuru karo, `first` ko sirf strictly bade `x` par neeche dhakelo, runner-up sirf tab lo jab `second < x < first`, aur agar `second` kabhi nahi hila to `NONE` chhapo.**
