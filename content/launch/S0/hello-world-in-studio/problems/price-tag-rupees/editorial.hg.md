## Samasya

**Pooja Lakshmi Kirana Store par apne papa ki madad karti hai. Har shelf par dukaan ke style me ek chhota price tag lagta hai: item ka naam, ek colon, phir `Rs.`, price aur aakhir me `/-`. Item ka naam aur uska price diya hai, tag chhapo.**

```text
Input:  Sugar 45
Output: Sugar: Rs. 45/-
```

Shabd aur number input se aate hain. Baaki har character fixed text hai.

## Samasya samjho

Is sawaal me trap chhote nishaan hain: colon, dot aur slash. Har ek ek character hai, aur judge har character check karta hai.

> **Note:** Code se pehle fixed characters gin lo. Item aur price ke beech bilkul 6 characters hain: colon, space, `R`, `s`, dot aur space. Price ke baad bilkul 2: `/` aur `-`.

**Input.** Ek line: item ka naam, ek space, phir price. Starter ne inhe pehle hi `item` (ek shabd) aur `p` (ek poora number) me padh liya hai.

- Kya item me space ya digit ho sakte hain? **Nahi.** Ye 1 se 15 English letters ka ek shabd hai.
- Price kitna bada ho sakta hai? 1 se 100000 tak. Isme aage zero nahi hote, jaise `045`.
- Kya item ka case badlein? **Nahi.** Bilkul waisa hi chhapo jaisa type hua.

**Output.** Ek line, tukde-tukde:

1. Item ka naam.
2. Uske turant baad colon `:`, usse pehle koi space nahi.
3. Ek space.
4. Letters `Rs` aur ek dot `.` (rupees ka chhota roop).
5. Ek space.
6. Price.
7. Price ke turant baad 2 characters `/-`, bina space.

**Process.** Hum ek shabd, kuch fixed text, ek number aur aur fixed text jodte hain. Kuch languages me pehle number ko text banana padta hai.

```text
READ item, p              (already done by the starter)
PRINT item + ": Rs. " + p + "/-"
```

## Hal tak pahuncho

Chalo kuch inputs haath se, character-by-character, try karte hain.

**Udaharan 1:** `Sugar 45` → `Sugar: Rs. 45/-`

Kyun ye example? Ye sample hai. Ye har fixed nishaan ko uski jagah par dikhata hai.

**Udaharan 2:** `A 1` → `A: Rs. 1/-`

Kyun ye example? Ye sabse chhota input hai: 1 letter ka item aur sabse chhota price. Fixed text data se lamba hai, isliye koi bhi chhoota nishaan turant dikh jaata hai.

**Udaharan 3:** `Wheat 100000` → `Wheat: Rs. 100000/-`

Kyun ye example? Ye sabse bada price hai, ek wholesale bori ka order. Isme 6 digits hain. Agar type iske liye chhota ho, to galat number chhapega.

**Udaharan 4:** `dAhI 7` → `dAhI: Rs. 7/-`

Kyun ye example? Ye case ka niyam jaanchta hai. Hum `dAhI` ko `Dahi` me theek nahi karte.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- Tag ki lambai hamesha item ki lambai + 8 + price ke digits hoti hai. `Sugar 45` ke liye ye 5 + 8 + 2 = 15 characters hai.
- Fixed text kabhi nahi badalta. Sirf item aur price badalte hain.
- Price ek number hai, par yahan hum use sirf chhaapte hain. Na jodte hain, na compare karte hain.

### Brute force

Ek bilkul seedha tareeka: tag ko ek-ek character banao. Item ka har letter jodo, phir `: Rs. ` ke 6 characters, phir price ke digits, phir `/` aur `-`. Digits haath se nikaalne ke liye baar-baar `% 10` se aakhri digit lo, phir unhe ulta karo.

```text
digits ← empty
n ← p
WHILE n > 0: put the last digit of n in digits; n ← n / 10
reverse digits
out ← item + ": Rs. " + digits + "/-"
PRINT out
```

Ye chalta hai, par ye haath se wo karta hai jo har language number chhapte waqt khud kar deti hai. Likhne me dheema hai aur galti karna aasaan.

### Optimal

Number chhapne ka kaam language ko karne do. C me `printf("%s: Rs. %d/-\n", item, p)` use karo. C++ me tukde `cout` ko bhejo, ya jodne ke liye `to_string(p)` use karo. Java me `item + ": Rs. " + p + "/-"` khud `p` ko text bana deta hai.

```text
tag ← item + ": Rs. " + text of p + "/-"
PRINT tag
```

**Ek galat raasta.** Python me bahut se beginners `print(item + ":", "Rs.", p, "/-")` likhte hain. Saaf dikhta hai. Par `print` apne items ke beech ek space daalta hai, isliye output `Sugar: Rs. 45 /-` aata hai, `/-` se pehle space ke saath. Judge Wrong Answer kehta hai. **Seekh: jab format me space nahi hai, to tukde khud `+` aur `str(p)` se jodo.**

**Ek aur galat raasta.** Python me `item + ": Rs. " + p` `TypeError` de kar ruk jaata hai, kyunki text aur number ko joda nahi ja sakta. `str(p)` use karo. C me beginner price ko `short` me rakh sakta hai. `short` me zyada se zyada 32767 aata hai, isliye `100000` ek galat, yahan tak ki negative, number ban kar nikalta hai.

> **Note:** Aankh se copy karte waqt dot aur slash aasaani se chhoot jaate hain. Fixed text statement se copy karo, phir gino: `: Rs. ` 6 characters hai aur `/-` 2.

## Code likho

Submit se pehle ye check karo:

- Kya colon item ke turant baad hai, usse pehle koi space nahi?
- Kya `Rs` ke baad dot hai, aur `Rs.` ke dono taraf ek-ek space?
- Kya `/-` price ke turant baad hai, bina space?
- Kya price `int` hai, `short` nahi?
- Python me, kya maine `str(p)` aur `+` use kiya, `print` ke andar commas nahi?
- Kya maine bilkul 1 line chhapi aur kuch nahi?

[[code-tabs]]

> **Note:** C me `%d` number ki jagah hai aur `%s` shabd ki jagah. Quotes ke andar baaki sab waisa hi chhapta hai, isliye colon, dot aur `/-` seedhe format text ke andar jaate hain.

## Jaancho aur seekho

Chalo sample `Sugar 45` par code ka dry run karte hain.

[[visual:price-tag-dry-run]]

| Kadam | item | p | tag | chhapa |
|---|---|---|---|---|
| read | `Sugar` | 45 | – | – |
| build | `Sugar` | 45 | `Sugar: Rs. 45/-` | – |
| print | `Sugar` | 45 | `Sugar: Rs. 45/-` | `Sugar: Rs. 45/-` |

**Time complexity (samay) kya hai?** O(L + D), jahan L item ki lambai hai (zyada se zyada 15) aur D price ke digits ki sankhya hai (zyada se zyada 6). Har character chhapna ek kadam hai.

**Space complexity kya hai?** Jude hue tag ke liye O(L + D). Agar tukde seedhe chhaapo, to extra jagah nahi lagti.

**Dilchasp observations.**

- Input ka number bhi digits ki tarah hi chhapta hai. Chhapte waqt computer use wapas text bana deta hai.
- Judge characters milaata hai, matlab nahi. Dukaandaar ke liye `Rs 45` aur `Rs. 45` ka matlab same hai, par judge ke liye ye alag hain.
- Constraints ki sabse badi value hi program ko sabse zyada todti hai. Use hamesha test karo.

**Aam galtiyan.**

- Dot chhoot gaya: `Sugar: Rs 45/-`.
- Colon se pehle space: `Sugar : Rs. 45/-`.
- `/-` se pehle space, aksar Python ke `print` me commas se.
- `/-` ki jagah `-/` likhna.
- C me `short` use karna, jo 32767 se upar ke price tod deta hai.

**Related sawaal.** 2 variables ke order ke liye `register-name-order` try karo, phir `ascii-house-sign`, jahan mushkil characters backslash aur shuru ke spaces hain.

**Interview follow-up.** Agar dukaan ko price comma ke saath chahiye, jaise `Rs. 1,250/-`, to? Tab number ko digits ke groups me todna padega. Uske liye division aur remainder chahiye, jo aap agle chapters me seekhoge.

> **Note:** Apni galti-diary me "output ka punctuation" likho. Har submit se pehle expected output ek baar aur padho, nishaan-by-nishaan.

**Har nishaan ek character hai: fixed text gino, aur number chhapne ka kaam language ko do.**
