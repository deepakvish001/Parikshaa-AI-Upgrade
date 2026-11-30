## Samasya

**Ek room temperature `t`, −20 se 55 tak. 18 se neeche `COLD` chhapo, 18 se 26 tak, dono end shaamil, `PLEASANT` chhapo, aur 26 se upar `HOT` chhapo.**

```text
Input:  26
Output: PLEASANT
```

Ye chapter ki sabse aasaan problem lagti hai, aur code sirf 6 line ka hai. Par isme wo 2 ideas hain jinse decision ke zyadatar bugs aate hain: band ka bilkul sahi edge, aur ladder me rungs ka order. Agar ye 2 cheezein yahan sahi ho gayi, to aage bills, grades aur tax slabs me bhi sahi hongi.

## Samasya samjho

**Input.** Ek line me 1 poora number `t`. Starter ne ise pehle se ek `int` me padh liya hai. Ye negative ho sakta hai, kyunki sardi me Leh ka ek room −20 ho sakta hai.

**Output.** Capital letters me ek shabd: `COLD`, `PLEASANT` ya `HOT`.

Code likhne se pehle wo sawaal poochho jo ek dhyaan se padhne wala poochhta hai:

- 18 cold hai ya pleasant? Statement kehta hai "18 se 26 tak, dono shaamil". Isliye 18 `PLEASANT` hai.
- 26 pleasant hai ya hot? Phir se "dono shaamil", isliye 26 `PLEASANT` hai. Sirf 27 aur upar `HOT` hain.
- Kya koi gap ya overlap hai? Nahi. "18 se neeche", "18 se 26 tak" aur "26 se upar" har poore number ko bilkul ek baar cover karte hain.

**Process.** Dhoondo ki 3 me se kaunse band me `t` hai, aur uska shabd chhapo.

> **Note:** "Neeche", "upar", "se ... tak" aur "dono shaamil" jaise shabd hi `<` ya `<=` decide karte hain. Code se pehle har band ko asli numbers ke saath range ki tarah likho: `t <= 17`, `18 <= t <= 26`, `t >= 27`. Phir edges tumse chhup nahi sakte.

## Hal tak pahuncho

Pehle ek chhoti decision table banao, jaisa lesson ne sikhaya. Har band ki ek row, uski condition aur ek example ke saath.

| Band | Condition | Example | Output |
|---|---|---|---|
| cold | `t < 18` | 17 | `COLD` |
| pleasant | `18 <= t && t <= 26` | 26 | `PLEASANT` |
| hot | `t > 26` | 27 | `HOT` |

Ab table check karo: har number kisi row me hai, aur koi number 2 rows me nahi. Badhiya. Chalo kuch values haath se try karte hain.

**Udaharan 1:** `26` → `PLEASANT`

Kyun ye example? Ye pehla sample hai, aur ye beech wale band ke upar wale edge par baitha hai. Jo code `t < 26` likhta hai, wo ise `HOT` me bhej deta hai. Ek galat sign, aur sample hi fail.

**Udaharan 2:** `17` → `COLD`

Kyun ye example? Ye doosra sample hai, neeche wale edge se 1 degree kam. Ye dikhata hai ki ladder ka pehla rung hi saara kaam kar deta hai.

**Udaharan 3:** `18` → `PLEASANT`

Kyun ye example? Ye beech wale band ka neeche wala edge hai. Jo code cold ke liye `t <= 18` likhta hai, wo ise `COLD` bolta hai. Samples 18 test nahi karte, isliye ise tumhe khud test karna hai.

**Udaharan 4:** `30` → `HOT`

Kyun ye example? Saaf saaf garam room. Ye galat order wali ladder ko pakadta hai, jaisa neeche galat mod dikhata hai.

**Observations.**

- Bilkul 3 bands hain, aur wo 2 jagah milte hain: 17 aur 18 ke beech, aur 26 aur 27 ke beech.
- Ladder me koi rung tabhi chalta hai jab uske upar ka har rung false tha. Isliye doosre rung ko phir se `t >= 18` bolne ki zaroorat nahi.
- Aakhri band ko koi check nahi chahiye: agar `t` na cold hai na pleasant, to wo hot hi hoga.

### Brute force

Har band ko alag se check karo, dono end likh kar, aur `else` bilkul mat lagao:

```text
READ t
IF t < 18: PRINT "COLD"
IF 18 <= t AND t <= 26: PRINT "PLEASANT"
IF t > 26: PRINT "HOT"
```

Ye decision table ko row by row code me utaarna hai. Ye sahi hai, kyunki kisi bhi `t` ke liye 3 me se bilkul 1 check true hota hai. Par ye kaam dohraata hai: number 18 2 baar aata hai aur number 26 2 baar aata hai. Agar company baad me edge ko 25 par le jaaye, to tumhe 2 jagah badalna padega, aur ek bhool gaye to gap ya overlap ban jaata hai.

### Optimal

Ek else-if ladder use karo jo sabse neeche wale band se upar jaati hai:

```text
READ t
IF t < 18:
    ans ← "COLD"
ELSE IF t <= 26:
    ans ← "PLEASANT"
ELSE:
    ans ← "HOT"
PRINT ans
```

Har edge number sirf ek baar aata hai. Doosra rung tabhi chalta hai jab `t < 18` false tha, isliye uske andar humein pehle se pata hai ki `t >= 18`.

**Ek galat mod: galat order.** Maan lo tum pleasant wala rung pehle likhte ho, `t >= 18` ki tarah. Ye 18 ke liye true hai, 26 ke liye bhi, aur 30 aur 50 ke liye bhi. Isliye har garam room pehle rung par ruk kar `PLEASANT` chhap deta hai. Uske neeche wala `t > 26` rung kabhi chal hi nahi sakta. Ladder tabhi kaam karti hai jab har rung un rungs ke baad check ho jo uske numbers ko bhi pakad lete.

> **Note:** Ladder me pehla true rung jeet jaata hai aur baaki chhod diye jaate hain. Jab 2 conditions ek hi number ke liye dono true ho sakti hain, to patli wali pehle aani chahiye. Neeche se upar jaana, `<` aur `<=` checks ke saath, har rung ko patla rakhta hai.

**Ek aur galat mod: upar wale edge par `<`.** Doosre rung me `t < 26` likhna bekhatar lagta hai. Par tab 26 dono rungs me fail hota hai aur `else` me gir jaata hai, isliye `HOT` chhapta hai.

## Code likho

Submit se pehle ye check karo:

- Kya pehla rung `t < 18` hai, taaki 18 cold na ho?
- Kya doosra rung `t <= 26` hai, `<=` ke saath, taaki 26 pleasant ho?
- Kya rungs order me upar jaate hain, cold se hot tak?
- Kya `else` bina kisi extra check ke `HOT` chhapta hai?
- Kya tum capital letters me bilkul 1 shabd chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `26`, par dry-run karte hain.

[[visual:ac-dry-run]]

| Step | t | rung asked | result | ans |
|---|---|---|---|---|
| read | 26 | – | – | – |
| cold | 26 | `t < 18` | false | – |
| pleasant | 26 | `t <= 26` | true | PLEASANT |
| print | 26 | – | – | PLEASANT |

Pehla rung fail hota hai, doosra rung true hai, aur `else` chhoot jaata hai. `PLEASANT` chhapta hai.

Ab wo edges test karo jo samples chhod dete hain: 17, 18, 26 aur 27, aur bounds −20 aur 55. Ye 6 numbers ladder ka har sign test karte hain. Agar ye 6 sahi hain, to code har `t` ke liye sahi hai.

**Time complexity (samay) kya hai?** O(1): zyada se zyada 2 comparisons, temperature kuch bhi ho. Brute force hamesha 4 comparisons karta hai, jo bhi O(1) hai.

**Space complexity kya hai?** O(1): ek number aur ek shabd.

**Dilchasp observations.**

- Yahi ladder upar se neeche bhi ja sakti hai: `t > 26` → `HOT`, warna `t >= 18` → `PLEASANT`, warna `COLD`. Dono order sahi hain, bas har rung un rungs ke baad check ho jo uske numbers ko bhi pakad lete.
- Ladder ko kabhi `&&` nahi chahiye, chahe beech wala band ek range hai. `else` tumhare liye `&&` ka kaam kar deta hai.
- Asli AC yahi idea zyada bands ke saath use karta hai, jaise har 3 degree par ek fan speed.

**Aam galtiyan.**

- `t < 26` ya `t <= 18` likhna, jo edge ko 1 degree khiska deta hai.
- `t >= 18` jaisa chauda rung kisi patle rung ke upar rakhna.
- `else` me `t > 26` check karna aur fail hone par kuch na chhapna.
- `HOT` ki jagah `Hot` ya `hot` chhapna.

> **Note:** Har band wali problem me har edge ke dono taraf ke 2 numbers test karo. Yahan wo 17 aur 18, aur 26 aur 27 hain. Is chapter ke zyadatar galat jawab inme se kisi ek par fail hote hain.

**Related problems.** `lift-capacity-check` 2 limits ko `&&` se jodta hai aur phir se `<` ya `<=` ka sawaal poochhta hai. `water-bill-category` me 4 bands hain, isliye wahan rungs ka order aur bhi zyada maayne rakhta hai.

**Interview follow-up.** Company ab ek chautha shabd chahti hai, `FREEZING`, 5 degree aur neeche ke liye. Naya rung kahan jaayega? Use `t < 18` ke upar jaana hoga, `t <= 5` ki tarah, kyunki har freezing room 18 se neeche bhi hai. Use doosre number par rakho to wo kabhi nahi chalega.

**Har band ko asli numbers ke saath range ki tarah likho, rungs ko aise order karo ki patle pehle aayein, aur har edge ke dono taraf test karo.**
