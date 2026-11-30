## Samasya

**`n` rows chhapo (1 ≤ n ≤ 9). Row `i` `n - i` spaces se shuru hoti hai aur phir digits `i`, `i - 1`, ..., 1 dikhati hai, beech me kuch nahi, taaki saari rows ek hi column me khatam hon.**

```text
Input:  4
Output:    1
          21
         321
        4321
```

Ye problem module ke 2 loop ideas milati hai. Pehla hai 2 andar wale loops se bani row, ek ke baad ek: spaces, phir items. Doosra hai ek loop jo neeche ginta hai. Dono ko aapne akele use kiya hai. Yahan wo ek hi bahar wala loop share karte hain.

## Samasya samjho

**Input.** Ek number `n`, aapke liye pehle se padha hua.

- Kitni rows hain? Bilkul `n`. Row 1 sabse upar hai.
- Har row kitni lambi hai? Hamesha `n` characters: `n - i` spaces plus `i` digits. Isi liye rows right side par line me aati hain.
- Digits kis taraf jaate hain? Neeche. Row 3 `321` hai, `123` nahi. Har row digit 1 par khatam hoti hai.
- Kya digits ke beech spaces hain? Nahi. `321` saath likhe 3 digits hain.
- `n` zyada se zyada 9 kyun hai? Taaki har number ek hi digit ho. 10 ke saath row me `10` hota, jo 2 characters hai, aur columns line me nahi rehte.

**Output.** `n` lines.

> **Note:** Judge line ke **end** ke spaces ignore karta hai, par **shuruaat** ke nahi. Is problem me shuruaat ke spaces hi asli baat hain. 1 space kam wali row galat jawab hai.

## Hal tak pahuncho

Pehle ek row socho, phir use bahar wale loop me rakho.

1. **Spaces.** Row `i` ko `n - i` spaces chahiye. 2 ends check karo: row 1 me `n - 1` spaces hain, aur row `n` me 0.
2. **Digits.** `d = i` se 1 tak neeche jaata loop, har baar `d` chhaapta hua.
3. **Line break.** Dono andar wale loops ke baad, unke andar nahi.

Bahar wala loop `i` 1 se `n` tak hai. Dono andar wale loops `i` use karte hain, isliye wo har row ke saath badalte hain.

**Udaharan 1:** `n = 3` → `  1`, ` 21`, `321`

Kyun ye example? Ye pehla sample hai aur itna chhota hai ki spaces haath se gine ja sakein: 2, 1 aur 0. Aakhri row left edge se shuru hoti hai.

**Udaharan 2:** `n = 5` → `    1` se `54321` tak

Kyun ye example? Ye doosra sample hai. Spaces 4, 3, 2, 1, 0 jaate hain, jo `i` ke 1 se 5 tak ke liye `5 - i` hai. Har row column 5 me `1` par khatam hoti hai.

**Udaharan 3:** `n = 1` → `1`

Kyun ye example? Space loop 0 baar chalta hai, kyunki `n - i = 0`. Digit loop ek baar chalta hai. 0 baar chalne wala space loop normal hai aur use kuch nahi chhapna chahiye.

**Udaharan 4:** `n = 2` → ` 1`, `21`

Kyun ye example? Ye sabse chhoti drawing hai jisme neeche ke dono galat mod pehle se dikh jaate hain. Row 1 ko bilkul 1 space chahiye, aur row 2 `21` padhni chahiye, `12` nahi.

| Row i | Spaces (n - i) | Digits | n = 4 ke liye row |
|---|---|---|---|
| 1 | 3 | 1 | `   1` |
| 2 | 2 | 21 | `  21` |
| 3 | 1 | 321 | ` 321` |
| 4 | 0 | 4321 | `4321` |

**Observations.**

- Spaces plus digits hamesha `n` hai. Agar aapke spaces aur digits milkar `n` nahi bante, to alignment toot gaya hai.
- Right edge ka digit hamesha 1 hai. Digits me sabse left wala digit hamesha `i` hai.
- Poori drawing me `n × n` characters hain, zyada se zyada 81. Yahan speed ki kabhi chinta nahi; dhyaan ki hai.

### Brute force

Har row ko `n` cells maano aur har cell ek condition se tay karo. Cell `c` (1 se `n` tak) space hai jab tak `c <= n - i`. Uske baad usme digit `n - c + 1` hai.

```text
READ n
FOR i FROM 1 TO n:
    FOR c FROM 1 TO n:
        IF c <= n - i:
            PRINT " "
        ELSE:
            PRINT n - c + 1
    PRINT newline
```

Ye sahi hai, par formula `n - c + 1` "`i` se neeche gino" se dekhna mushkil hai. Ye patterns chapter ka grid wala tareeka hai.

### Optimal

```text
READ n
FOR i FROM 1 TO n:
    REPEAT n - i TIMES:
        PRINT " "
    FOR d FROM i DOWN TO 1:
        PRINT d
    PRINT newline
```

**Ek galat mod: digits upar ginte hain.** Patterns chapter ki kai staircases upar ginti hain, isliye haath aadat se `for (d = 1; d <= i; d++)` likh deta hai. Spaces ab bhi sahi hain, isliye shape sahi lagti hai. Par row 3 `123` kehti hai. `n = 2` ke liye aakhri row pehle hi `21` ki jagah `12` chhaapti hai.

**Ek aur galat mod: width `n - 1`.** Agar aap sochte ho "aakhri row me 0 spaces hain, uske upar wali me 1", to aap `n - i - 1` spaces likh sakte ho. Ab har row 1 column pehle shuru hoti hai, aur aakhri row -1 spaces maangti hai, jise loop chupchaap 0 maan leta hai. `n = 2` ke liye row 1 bina kisi space ke `1` chhaapti hai.

> **Note:** Space count ke liye, code karne se pehle formula ko pehli row **aur** aakhri row par test karo. `n - i` `n - 1` aur 0 deta hai. `n - i - 1` `n - 2` aur -1 deta hai. -1 pakka nishaan hai ki formula off by one hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya bahar wala loop `i` ko 1 se `n` tak chalata hai?
- Kya space loop bilkul `n - i` spaces chhaapta hai?
- Kya digit loop `i` se shuru hokar 1 tak **neeche** jaata hai?
- Kya digits ke beech kuch nahi chhapta?
- Kya newline dono andar wale loops ke baad hai, har row me ek baar?
- Kya samples `  1`, ` 21`, `321` aur 5-row drawing chhaapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 3`, par code ka dry run karte hain.

[[visual:digit-steps-dry-run]]

| i | chhape gaye spaces | chhape gaye digits | row |
|---|---|---|---|
| 1 | 2 | 1 | `  1` |
| 2 | 1 | 2, 1 | ` 21` |
| 3 | 0 | 3, 2, 1 | `321` |

Har row me 3 characters hain, aur har row 1 par khatam hoti hai.

**Time complexity (samay) kya hai?** Har row `n` characters chhaapti hai, aur `n` rows hain. Isliye ye O(n^2) hai, zyada se zyada 81 characters. Brute force bhi O(n^2) hai; wo bas har cell alag tareeke se tay karta hai.

**Space complexity kya hai?** O(1). Java rows ko `StringBuilder` me banata hai, par usme zyada se zyada 90 characters hote hain.

**Interesting observations.**

- Agar aap 2 andar wale loops ka order palat do (pehle digits, phir spaces), to drawing left-aligned ho jaati hai. Tab spaces line ke end me jaate hain, jahan judge unhe ignore karta hai.
- Har row ko right se left padho to `1`, `12`, `123` milta hai: upar ginti wali staircase. Ek hi drawing dono directions chhupaye hue hai.

**Common mistakes.**

- Digits ko neeche ki jagah upar ginna.
- `n - i` ki jagah `n - i - 1` spaces, ya `i` spaces chhaapna.
- Digits ke beech space rakhna, jaise `3 2 1`.
- Newline ko digit loop ke andar chhaapna, jisse har digit apni line par aata hai.

> **Note:** Jab pattern me 2 andar wale loops hon, to code ke paas har ek ki ginti row 1 aur row `n` ke liye likho. Agar dono rows par 2 ginti milkar row ki lambai nahi banti, to kuch bhi run karne se pehle formula theek karo.

**Related problems.** `countdown-number-rows` bhi neeche ginti hai, par numbers ke beech spaces ke saath aur bina right alignment ke. `hash-staircase` ek andar wale loop wali seedhi left-aligned staircase hai. `floyd-number-triangle` har row ko phir se shuru karne ki jagah rows ke paar ek counter rakhti hai.

**Interview follow-up.** `n` ko 20 tak kaise allow karoge? Tab rows me `12` jaise 2 digits wale numbers aate hain, aur ek character wale cells line me nahi rehte. Ek fix hai har number ko 2 characters ki fixed width dena aur numbers ke beech 1 space rakhna. Tab space count us width se phir se nikalna padta hai.

**Har row `n - i` spaces hai, phir `i` se 1 tak neeche jaata loop, phir ek newline.**
