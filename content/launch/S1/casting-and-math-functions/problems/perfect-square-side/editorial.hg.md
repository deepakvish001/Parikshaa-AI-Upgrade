## Samasya

**Ek square plot ka area `a` square centimetre hai, aur `a` ek perfect square hai (1 ≤ a ≤ 10^12). Ek side ki lambai poore number ki tarah chhapo.**

```text
Input:  9801
Output: 99
```

Side area ka square root hai. Language humein `sqrt` deti hai, par wo `double` lautata hai. Isliye ye problem 2 cheezon ke baare me hai: bade `a` ko sahi type me rakhna, aur `double` ko safely wapas poore number me badalna.

## Samasya samjho

**Input.** Ek line me 1 poora number, `a`. Starter ne ise pehle hi `long long` (C++, C) ya `long` (Java) me padh liya hai.

- `a` kitna bada ho sakta hai? 10^12 tak. Sabse bada `int` 2147483647 hai, lagbhag 2·10^9. Isliye `a` `int` me fit **nahi** hota.
- Side kitni badi ho sakti hai? 10^12 ka square root 10^6 hai. Side `int` me fit hoti hai, par `a` se match karne ke liye hum use `long long` / `long` me rakhte hain.
- Kya `a` 1 ho sakta hai? **Haan.** Side 1 hai.
- Kya `a` hamesha perfect square hai? **Haan.** Isliye exact jawab hamesha poora number hai.

**Output.** Ek poora number: side. Na `99.0`, na `1e+06`.

**Process.** Square root lo, phir use poore number me badlo. Kyunki asli root poora number hai, sawaal sirf itna hai ki `double` ko us par kaise utaarein.

> **Note:** `sqrt` hamesha `double` deta hai, 9801 ke liye bhi. C++ me `#include <cmath>` ke saath `sqrt((double) a)` likho; Java me ye `Math.sqrt(a)` hai. Poora number chhaapne ke liye result ko wapas badalna padega.

## Hal tak pahuncho

Chalo kuch plots haath se try karte hain.

**Udaharan 1:** `9801` → `99`

Kyun ye example? Ye pehla sample hai. 99 × 99 = 9801. `sqrt(9801.0)` 99.0 hai, aur hum `99` chhaapte hain.

**Udaharan 2:** `15241383936` → `123456`

Kyun ye example? Ye doosra sample hai, aur `a` 2147483647 se bada hai. Jo program `a` ko `int` me padhta hai wo yahan toot jaata hai. C++ me read fail hota hai aur `a` 2147483647 ban jaata hai, isliye wo 46340 chhaapta hai. Java me `nextInt` crash ho jaata hai.

**Udaharan 3:** `1` → `1`

Kyun ye example? Ye sabse chhota plot hai. Root 1.0 hai aur jawab 1.

**Udaharan 4:** `1000000000000` → `1000000`

Kyun ye example? Ye sabse bada plot hai, 10^12. Root 10^6 hai. C++ me `double` seedha chhaapne par `1e+06` aata hai, kyunki `cout` default me sirf 6 significant digits dikhata hai.

**Observations.**

- Input ko 64 bits chahiye, par jawab zyada se zyada 10^6 hai.
- `double` lagbhag 9·10^15 tak ka har poora number exact rakhta hai, isliye yahan `(double) a` exact hai.
- Asli root poora number hai, isliye `double` result uske bahut kareeb hona chahiye. "Bahut kareeb" hi chaabi hai: wo thoda sa upar ya thoda sa neeche ho sakta hai.

### Brute force

`sqrt` bilkul use mat karo. Sides 1, 2, 3, … try karo jab tak square `a` tak na pahunch jaaye:

```text
side ← 1
WHILE side × side < a:
    side ← side + 1
PRINT side
```

Ye sirf poore numbers use karta hai, isliye exact hai. Par isme loop chahiye, jo S1 me baad me aata hai, aur ye 10^6 steps tak leta hai. Ye achha checker banta hai.

### Optimal

```text
READ a                       (64-bit)
root ← sqrt((double) a)
side ← round(root)           (to the nearest whole number)
PRINT side
```

C++ me: `(long long) llround(sqrt((double) a))`. Java me: `Math.round(Math.sqrt(a))`, jo pehle se `long` lautata hai. C me: `<math.h>` se `llround`. Python me: `round(math.sqrt(a))`. JavaScript me: `Math.round(Math.sqrt(a))`.

**Cast ki jagah round kyun?** Cast `(long long) root` decimals ko **kaat** deta hai. Agar `root` 99.0 ki jagah 98.99999999999999 nikalta, to kaatne se 98 milta, jo galat hai. Nearest tak round karna 99 deta hai, galti thodi upar ho ya thodi neeche. Is size ke perfect squares ke liye aaj ke computer aksar exact root dete hain, isliye seedha cast bhi aksar chal jaata hai. Par "aksar" "hamesha" nahi hai: thoda alag number, pichhli calculation se aayi value, ya alag machine ise neeche dhakel sakti hai. Lesson ne yahi khatra `(int) pow(10, 2)` ke 99 dene me dikhaya tha. Round karne ka koi kharcha nahi, aur wo darwaza band ho jaata hai.

**Ek galat mod.** `int a; cin >> a;` aur phir `(int) sqrt(a)`. Pehla sample pass hota hai, isliye theek lagta hai. Par `15241383936` par read overflow hota hai. C++ 2147483647 rakhta hai aur 46340 chhaapta hai. Java ka `nextInt` error phenkta hai aur program crash hota hai.

**Ek aur galat mod.** `cout << sqrt((double) a);`. Value sahi hai, par wo `double` hai. 10^12 ke liye ye `1e+06` chhaapta hai. Java me, `println(Math.sqrt(a))` pehle sample par `99.0` chhaapta.

> **Note:** Type chunne se pehle sabse bada input dekho, sample nahi. Yahan sample `9801` `int` me fit hota hai, par limit 10^12 nahi. C++ aur C me `long long`, Java me `long`.

## Code likho

Submit se pehle ye check karo:

- Kya `a` `long long` / `long` me rakha hai?
- Kya main `sqrt` ko `double` deta hoon?
- Kya main `llround` ya `Math.round` se nearest tak round karta hoon, sirf cast nahi?
- Kya main poora number chhaapta hoon, `double` nahi?
- Kya maine `15241383936` aur `1000000000000` test kiye?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `9801` par dry-run karte hain.

[[visual:square-plot-dry-run]]

| Step | a | root | side |
|---|---|---|---|
| read | 9801 | – | – |
| root | 9801 | 99.0 | – |
| round | 9801 | 99.0 | 99 |

Phir `99` chhapta hai. Agar `root` 98.99999999999999 nikalta, to round step phir bhi 99 deta, jabki kaatna 98 deta.

**Time complexity (samay) kya hai?** O(1). Ek square root, ek rounding aur ek print. Brute force O(√a) hai, 10^6 steps tak.

**Space complexity kya hai?** O(1): ek 64-bit poora number, ek `double` aur side.

**Dilchasp observations.**

- Type wali samasya aur decimal wali samasya alag hain. Aap ek sahi aur doosri galat kar sakte ho, aur dono me marks jaate hain.
- Rounding sirf isliye chalti hai kyunki hum jaante hain ki asli jawab poora number hai. Agar `a` koi bhi number ho sakta, to rounding galat hoti: √13 lagbhag 3.6 hai, uska poora hissa 3 hai, par rounding 4 deti hai.
- Kahin bade squares ke liye, lagbhag 9·10^15 ke paar, `(double) a` khud exact nahi rehta. Tab rounding bhi kaafi nahi, aur aap poore numbers se `side × side` check karoge.

**Aam galtiyan.**

- `a` ko `int` me padhna.
- Round ki jagah `(long long) sqrt(a)` se kaatna.
- `double` chhapna, jo `1e+06` ya `99.0` deta hai.
- `pow(a, 0.5)` use karna, jo wahi double ki chintayein laata hai.

> **Note:** Jab koi math function `double` lautaye par aap jaante ho ki jawab poora number hai, to nearest tak round karo. Kabhi sirf mat kaato.

**Related problems.** `percentage-two-decimals` ulta case hai: wahan jawab decimal hai, aur hum `double` rakh kar 2 decimals ke saath chhaapte hain. `temperature-change-abs` poore numbers par ek aur math function, `abs`, use karta hai.

**Interview follow-up.** Bina floating point par bharosa kiye kaise check karoge ki round kiya hua `side` sach me root hai? `long long` me `side * side` nikaalo aur `a` se compare karo. Agar barabar nahi, to `side - 1` aur `side + 1` try karo. Ye "ek se theek karo" step hi wo tareeka hai jisse saavdhaan code kisi bhi size ka poore number wala square root dhoondhta hai.

**Bade inputs 64 bits me rakho, aur jab `double` ko poora number hona chahiye, to use kaatne ki jagah nearest tak round karo.**
