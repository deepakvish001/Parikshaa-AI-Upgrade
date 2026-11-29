## Samasya

**District Library me Nisha ek hi wapsi ki tareekh 3 style me likhti hai: slash ke saath, dash ke saath aur dot ke saath. Din, mahina aur saal pehle se padhe hue hain. 3 line bilkul sahi chhapo.**

```text
Input:  5 8 2024
Output: 5/8/2024
        5-8-2024
        5.8.2024
```

Har line par numbers wahi rehte hain. Sirf unke beech ka character badalta hai.

## Samasya samjho

Type karne se pehle output format waise padho jaise judge padhta hai: ek-ek character.

> **Note:** Judge ko nahi pata ki "tareekh" kya hoti hai. Wo sirf characters dekhta hai. `5/8/2024` aur `5 / 8 / 2024` do alag text hain, chahe insaan dono ko ek hi tareekh padhe.

**Input.** Ek line me 3 whole numbers: din `d`, mahina `m` aur saal `y`. Starter ne inhe pehle hi padh liya hai.

- Kya din ek digit ka ho sakta hai? **Haan.** Din 5 bas `5` hai.
- Kya din aur mahina same number ho sakte hain, jaise `12 12 2012`? **Haan.** Tab bhi pehle din chhapte hain.
- Kya tareekh hamesha asli hai? **Haan.** 31 April kabhi nahi aata, isliye hum ise check nahi karte.

**Output.** Bilkul 3 line. Line 1 ko tukde-tukde dekho:

1. Din.
2. Ek slash `/`, uske pehle ya baad koi space nahi.
3. Mahina.
4. Ek aur slash.
5. Saal.
6. Ek newline.

Line 2 aur 3 me bhi yehi 6 tukde hain. Fark sirf separator ka hai: line 2 par `-` aur line 3 par `.`.

**Process.** Kuch nahi. Hum koi number jodte, milaate ya badalte nahi. Hum bas 3 numbers ko sahi separators ke beech rakhte hain. Isliye ye exact output ki saaf practice hai, aur is chapter ka poora idea yahi hai.

Pehla plan:

```text
READ d, m, y          (already done by the starter)
PRINT d "/" m "/" y, then a newline
PRINT d "-" m "-" y, then a newline
PRINT d "." m "." y, then a newline
```

Ab is plan ko kuch tareekhon par haath se jaanchte hain.

## Hal tak pahuncho

**Udaharan 1:** `5 8 2024` → `5/8/2024`, `5-8-2024`, `5.8.2024`

Kyun ye example? Ye pehla sample hai. Din aur mahina dono 1 digit ke hain, to ye dikhata hai ki aage zero nahi lagana.

**Udaharan 2:** `23 11 1998` → `23/11/1998`, `23-11-1998`, `23.11.1998`

Kyun ye example? Yahan dono 2 digits ke hain. Ye dikhata hai ki line lambi ho jaati hai, par pattern nahi badalta.

**Udaharan 3:** `10 10 2000` → `10/10/2000`, `10-10-2000`, `10.10.2000`

Kyun ye example? Isme numbers ke andar zero hain. Wo zero asli digits hain aur rehne chahiye. Jo program leading-zero bug theek karne ke liye "zero hata de", wo yahan toot jaayega.

**Udaharan 4:** `13 4 2020` → `13/4/2020`, `13-4-2020`, `13.4.2020`

Kyun ye example? Din 12 se bada hai. Agar galti se mahina pehle chhapa, to `4/13/2020` milega, aur saaf dikhta hai ki ye galat hai.

Neeche dry run me hum Udaharan 1 follow karenge, kyunki ye wo sample hai jo aap dekh sakte ho.

**Observations.**

- 3 line me separator ke alawa sab kuch same hai. Isliye 3 print statement lagbhag ek jaise dikhte hain.
- Numbers apne hi digits ke saath chhapte hain. Na kuch bharna, na kuch kaatna.
- Har line me 2 separators ke aas-paas bilkul 4 hisse hain, aur koi space nahi.

### Brute force

Sabse seedha tareeka: list `/`, `-`, `.` ke har separator ke liye ek line ek-ek character karke banao. Din ke digits, separator, mahine ke digits, phir separator aur saal ke digits jodo. 3 line rakh lo, phir chhaapo.

```text
FOR each sep in ["/", "-", "."]:
    line ← empty
    add each character of d, sep, m, sep, y to line
    keep line
PRINT the 3 lines, one per line
```

Ye sahi hai, par jo kaam 3 print statement kar dete hain uske liye ye loop aur extra variables use karta hai. Phir bhi ye asli baat saaf dikhata hai: **line se line sirf separator badalta hai.**

### Optimal

3 line ko 3 print statement se likho. C++ me tukde `<<` se bhejo aur `"\n"` se khatam karo. Java me `System.out.println(d + "/" + m + "/" + y)` use karo. Kyunki `"/"` string hai, Java tukdon ko text ki tarah jodta hai.

```text
PRINT d + "/" + m + "/" + y
PRINT d + "-" + m + "-" + y
PRINT d + "." + m + "." + y
```

**Ek galat raasta.** Bahut se beginners line 2 likhte hain, use copy karke line 3 banate hain, aur ek separator badalna bhool jaate hain. Output me `5-8-2024` do baar aata hai. Screen par ye "tareekh jaisa dikhta hai", to unhe pata nahi chalta. Judge line 3 ko `5.8.2024` se milaata hai aur Wrong Answer kehta hai. **Seekh: line copy karne ke baad use dobara padho aur har wo tukda badlo jo badalna chahiye.**

**Ek aur galat raasta.** C me kisi ne `%02d` dekha hai aur tareekh ko "saaf" dikhane ke liye use kar deta hai. Ye `05/08/2024` chhaapta hai. Saaf hai, par statement ye nahi maangta. Statement kehta hai aage zero nahi, isliye seedha `%d` use karo.

> **Note:** Java me single quotes wala `d + '/' + m` ek jaal hai. `'/'` ek character hai, string nahi, aur Java use number ki tarah jod deta hai. Jo text chhapna hai uske liye hamesha double quotes use karo.

## Code likho

Submit karne se pehle ye list check karo:

- Kya 3 line me order din, mahina, saal hai?
- Kya line 1 par `/`, line 2 par `-` aur line 3 par `.` hai, aur kya har line ke dono separator badle?
- Kya numbers waise hi chhape, bina `%02d` aur bina extra zero?
- Kya kisi separator ke pehle ya baad koi space nahi hai?
- Kya bilkul 3 line chhapi aur kuch nahi, jaise `Date:`?

[[code-tabs]]

> **Note:** 3 line same variables use karti hain. Agar kisi line me galat number dikhe, to galti tukdon ke order me hai, input me nahi.

## Jaancho aur seekho

Chalo sample `5 8 2024` par code ka dry run karte hain.

[[visual:date-dry-run]]

| Kadam | d | m | y | ab tak chhapa |
|---|---|---|---|---|
| read | 5 | 8 | 2024 | – |
| slash | 5 | 8 | 2024 | `5/8/2024` |
| dash | 5 | 8 | 2024 | `5/8/2024`, `5-8-2024` |
| dot | 5 | 8 | 2024 | `5/8/2024`, `5-8-2024`, `5.8.2024` |

**Time complexity (samay) kya hai?** O(1). Hum 3 chhoti line chhapte hain, aur har line me zyada se zyada 10 characters hain. Numbers ke size se kaam asal me nahi badalta.

**Space complexity kya hai?** O(1). Hum sirf 3 numbers rakhte hain.

**Dilchasp observations.**

- Separator bhi digit ki tarah ek character hai. Judge use utne hi dhyaan se check karta hai.
- Ek hi data kai format me dikh sakta hai. Format statement tay karta hai, aapki aadat nahi.
- 12 se bade din wale tests ulta order turant pakadte hain. 10 se chhote din wale tests aage ka zero pakadte hain.

**Aam galtiyan.**

- Line copy karke purana separator chhod dena.
- `5` ki jagah `05` chhapna.
- Mahina pehle rakhna.
- Space daal dena, jaise `5 / 8 / 2024`.
- Numbers se pehle `Date: ` jaisa label chhapna.

**Related sawaal.** Agla `comma-separated-runs` try karo, jahan kai values ek line me comma ke saath aati hain, phir `tab-separated-bill`, jahan separator ek tab hai jo screen par dikhta nahi.

**Interview follow-up.** Agar register ko din hamesha 2 digits me chahiye, jaise `05/08/2024`? Tab `%02d` hi sahi tool hai. Kaunsa tool sahi hai, ye statement ka format tay karta hai.

> **Note:** Jab test fail ho, apna output aur expected output ek ke neeche ek rakho aur column-by-column milao. Pehla column jo alag hai, wahi aapka bug hai.

**Numbers wahi, separators alag: format padho, phir bilkul wahi chhapo.**
