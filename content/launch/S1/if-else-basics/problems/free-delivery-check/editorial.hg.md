## Samasya

**Ek order `x` rupees ka hai (1 ≤ x ≤ 10^5). Agar `x` 499 ya usse zyada hai, to `FREE` aur phir `x` chhapo. Nahi to `FEE 40` aur phir `x + 40` chhapo.**

```text
Input:  350
Output: FEE 40
        390
```

Is baar har block **2 kaam** karta hai, ek nahi. Isse blocks aur braces ka topic aata hai: kaunsi lines `if` ki hain, kaunsi `else` ki, aur kaunsi har baar chalti hain. Isme pehle jaisa boundary ka sawaal bhi hai: kya khud 499 free hai?

## Samasya samjho

**Input.** Ek line me 1 poora number `x`. Starter ne use pehle se ek `int` me padh liya hai.

- Kya `x` bilkul 499 ho sakta hai? **Haan**, aur tab delivery **free** hai.
- Kya `x` bahut chhota ho sakta hai, jaise 1? **Haan.** Tab total 1 + 40 = 41 hai.
- Total kitna bada ho sakta hai? Zyada se zyada 10^5, ek bade free order ke liye. Paid order zyada se zyada 498 + 40 = 538 hai. Sab kuch `int` me fit hota hai.

**Output.** Bilkul 2 lines. Pehli line ek label hai, `FREE` ya `FEE 40`. Doosri line wo amount hai jo Pooja Saini leti hain.

**Process.** `x` ko 499 se compare karo. Bade orders `x` dete hain. Chhote orders `x + 40` dete hain. Label customer ko wajah batata hai.

> **Note:** Decision order amount `x` par hota hai, total par nahi. 459 ka order fee ke baad 499 ban jaata hai, par wo phir bhi chhota order tha, isliye fee lagti hai. Pehle decide karo, phir calculate karo.

## Hal tak pahuncho

Chalo kuch phone orders haath se lete hain.

**Udaharan 1:** `350` → `FEE 40`, `390`

Kyun ye example? Ye pehla sample hai, ek chhota order. Ye `else` block dikhata hai, jahan label aur fee dono badalte hain.

**Udaharan 2:** `1200` → `FREE`, `1200`

Kyun ye example? Ye doosra sample hai, ek bada order. `if` block chalta hai, aur amount jaisa hai waisa rehta hai.

**Udaharan 3:** `499` → `FREE`, `499`

Kyun ye example? Ye boundary hai. "499 ya usse zyada" me 499 shaamil hai, isliye ye order free hai. `x > 499` ise galti se 40 rupees charge karega.

**Udaharan 4:** `498` → `FEE 40`, `538`

Kyun ye example? Ye limit se 1 rupee neeche hai, aakhri order jo fee deta hai. Customer ke liye accha hota ki 1 rupee ki mithai jod kar 39 rupees bachaye, par hamara program sirf rule follow karta hai.

**Observations.**

- Orders bilkul 2 tarah ke hain, isliye ek `if-else` kaafi hai.
- Har tarah ke 2 facts hain: ek label aur ek amount. Dono saath badalne chahiye. Agar label `FREE` kahe par amount me 40 jude hon, to output galat hai.
- Isliye har block me label aur amount saath-saath, braces ki ek jodi ke andar rehte hain.

### Brute force

Fee ko ek number samjho jo 40 se shuru hota hai, aur order kaafi bada ho to 0 ban jaata hai. Phir us fee ka label dekho.

```text
READ x
fee ← 40
IF x >= 499:
    fee ← 0
label ← "FREE" if fee is 0, "FEE 40" if fee is 40
PRINT label
PRINT x + fee
```

Ye sahi hai, aur ye lesson wala "default, jo sirf kabhi-kabhi badle" shape hai. Isme fee ko waapas label me badalne ke liye ek lookup chahiye, jo yahan zaroorat se ek step zyada hai.

### Optimal

```text
READ x
IF x >= 499:
    label ← "FREE"
    total ← x
ELSE:
    label ← "FEE 40"
    total ← x + 40
PRINT label
PRINT total
```

`350` ke liye test `350 >= 499` false hai, isliye `else` block `label` ko `FEE 40` aur `total` ko 390 banata hai. `1200` ke liye test true hai, isliye `if` block `FREE` aur 1200 set karta hai. Aakhir ke 2 prints ek baar chalte hain, chahe koi bhi block chala ho.

C aur JavaScript code variables me save karne ki jagah blocks ke andar hi chhapte hain. Tab har block me 2 print lines hoti hain, aur braces aur bhi zaroori ho jaate hain.

**Ek galat mod.** `else` ke braces chhod do, kyunki "ye to chhota hai":

```c
} else
    printf("FEE 40\n");
    printf("%d\n", x + 40);
```

Indentation kehta hai ki dono lines `else` ki hain. Compiler indentation nahi padhta. Braces ke bina `else` sirf apne theek baad wale **ek** statement ka maalik hai. Doosra `printf` bahar hai, isliye har baar chalta hai. Chhote order ke liye output sahi dikhta hai. `1200` ke liye program `FREE`, `1200`, aur phir ek 3rd line, `1240`, chhapta hai.

**Ek aur galat mod.** Fee galat block me: `FREE` block `x + 40` chhapta hai aur `FEE 40` block `x`. Labels sahi hain, par har customer galat amount deta hai.

**Teesra galat mod.** `if (x > 499)`. Ye dono samples pass karta hai, par bilkul 499 ke order par 40 rupees charge karta hai.

> **Note:** Har `if` aur `else` block ke aas-paas braces lagao, chahe block me ek hi line ho. Tab baad me doosri line jodne se program nahi toot ta, aur code saaf dikhata hai ki kya kahan ka hai.

## Code likho

Submit se pehle ye check karo:

- Kya meri condition `x >= 499` hai, `x > 499` nahi?
- Kya har block ki dono lines ke aas-paas uski apni braces ki jodi hai?
- Kya 40 sirf `FEE 40` block me juda hai?
- Kya label bilkul `FREE` ya `FEE 40` hai, `40` se pehle ek space ke saath?
- Kya maine 498, 499 aur ek bada order test kiya?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `350` par dry-run karte hain.

[[visual:delivery-dry-run]]

| Input x | `x >= 499` | Kaunsa block chala | Line 1 | Line 2 |
|---|---|---|---|---|
| 350 | false | else | FEE 40 | 390 |
| 499 | true | if | FREE | 499 |
| 498 | false | else | FEE 40 | 538 |
| 1200 | true | if | FREE | 1200 |

Beech ki 2 rows dekho. Order me 1 rupee ka fark output ki dono lines badal deta hai. Isi liye boundary jodi, 498 aur 499, har test list me honi chahiye.

**Time complexity (samay) kya hai?** O(1). Ek comparison, zyada se zyada ek addition, aur 2 prints. Brute force bhi yahi karta hai, ek extra lookup ke saath.

**Space complexity kya hai?** O(1): order ke liye ek `int`, total ke liye ek, aur ek chhota label.

**Dilchasp observations.**

- Output me 2 lines hain par decision sirf ek. Dono lines ek hi block se aati hain, isliye hamesha mel khaati hain.
- Agar dukaan fee 50 kar de, to aapko 2 jagah badalna padega: label aur addition. Fee ko ek variable me rakhna, jaisa brute force karta hai, matlab ek hi badlaav.
- Paid amounts 41 se 538 tak hain. Free amounts 499 se 100000 tak. 2 ranges overlap karti hain: 499 aur 538 dono line 2 par aa sakte hain. Line 1 unhe alag batati hai.

**Aam galtiyan.**

- `>=` ki jagah `>`, jo 499 par fee laga deta hai.
- Braces chhoot jaana, jisse ek block ke liye bani line har baar chalti hai.
- Fee galat block me jodna.
- Bina space ke `FEE40`, ya small letters me `Free`.
- Order ki jagah total par decide karna, jisse 459 galti se free ho jaata hai.

> **Note:** Jab block me 2 lines hon, to ek input test karo jo us block me jaaye **aur** ek jo na jaaye. Braces wala bug sirf us taraf dikhta hai jahan extra line nahi chalni chahiye.

**Related problems.** `bigger-of-two-if` wahi "guess, phir badlo" shape use karta hai jo yahan brute force bhi use karta hai. `absolute-without-abs` ek `if` block ke andar value badalta hai aur uske baad chhapta hai.

**Interview follow-up.** Agar 999 ya zyada ke orders ko gift box bhi mile, aur program ko unke liye 3rd line `GIFT` chhapni ho? Aap pehle `if-else` ke baad ek doosra, alag `if (x >= 999)` jodoge, jo `GIFT` chhapta hai. 999 ya zyada ka har order 499 ya zyada bhi hai, isliye wo pehle se free block me hai. 2 decisions ek doosre se alag hain, aur har ek ko apni boundary par apna test chahiye.

**Jab block ek se zyada kaam kare, use braces do, aur jo cheezein saath badalni hain unhe ek hi block me rakho.**
