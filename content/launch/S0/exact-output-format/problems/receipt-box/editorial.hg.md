## Samasya

**Thomas ke chai stall ki receipt me 6 line hain: stall ke naam wala 3-line ka box, label ke baad tab wali item line aur total line, aur asli double quotes ke andar ek thank-you line. Ise bilkul sahi chhapo.**

```text
Input:  Samosa 20
Output:
+----------------+
| Chai Stall     |
+----------------+
Item:<TAB>Samosa
Total:<TAB>Rs. 20/-
"Thank you, visit again!"
```

`<TAB>` ka matlab ek tab character hai. Ye chapter ka stretch sawaal hai: isme ab tak seekha har tool milta hai.

## Samasya samjho

Kuch bhi likhne se pehle receipt ko do tarah ki lines me baanto.

- **Fixed lines:** 1, 2, 3 aur 6. Ye har test me same hain.
- **Input wali lines:** 4 aur 5. Ye `item` aur `p` use karti hain.

> **Note:** Lamba fixed output yaad se type mat karo. Har fixed line statement se copy karo, phir uske khaas characters gino: dash, space, quotes.

**Input.** Ek line: item ka naam (1 se 12 letters) aur price `p` (1 se 9999). Starter ne dono pehle hi padh liye hain.

**Output, line-by-line.**

1. `+`, phir 16 dash, phir `+`. Ye 18 characters hain.
2. `| `, phir `Chai Stall` (10 characters), phir 5 space, phir `|`. Ye bhi 18 characters, isliye box ke kinaare seedhe hain.
3. Line 1 jaisi hi.
4. `Item:`, ek tab, item ka naam.
5. `Total:`, ek tab, `Rs. ` (dot ke baad ek space ke saath), price, `/-`.
6. Ek double quote, `Thank you, visit again!`, ek double quote.

**Process.** Kuch nahi. Par 3 alag "mushkil" characters aate hain:

- **tab**, jo `\t` likha jaata hai;
- **double quote**, jo string ke andar `\"` likha jaata hai, kyunki seedha `"` string khatam kar dega;
- **line 2 ke andar ke space**, jo saade space hain, aur bilkul 5 hone chahiye.

Pehla plan:

```text
READ item, p                       (already done by the starter)
PRINT "+----------------+"
PRINT "| Chai Stall     |"
PRINT "+----------------+"
PRINT "Item:" TAB item
PRINT "Total:" TAB "Rs. " p "/-"
PRINT QUOTE "Thank you, visit again!" QUOTE
```

## Hal tak pahuncho

**Udaharan 1:** `Samosa 20` → upar dikhayi receipt

Kyun ye example? Ye pehla sample hai aur isme receipt ka har hissa hai.

**Udaharan 2:** `Pazhampori 145` → wahi box, `Item:<TAB>Pazhampori`, `Total:<TAB>Rs. 145/-`, wahi aakhri line

Kyun ye example? Lamba item aur lamba price. Line 4 aur 5 lambi ho jaati hain, par box nahi badalta. Box item ke hisaab se nahi badhta.

**Udaharan 3:** `Tea 7` → `Item:<TAB>Tea` aur `Total:<TAB>Rs. 7/-`

Kyun ye example? Bahut chhoti total line. Agar tab ki jagah space likhe, ya `/-` se pehle space daala, to yahan aasaani se dikhta hai.

**Udaharan 4:** `Chai 10` → `Item:<TAB>Chai`

Kyun ye example? Shabd `Chai` box me bhi hai. Ye yaad dilata hai ki line 2 fixed text hai, item nahi.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- 6 me se sirf 2 line input par depend karti hain.
- Box ki 3 line sab 18 characters chaudi honi chahiye. Line 1 aur 3 same string hain.
- Code ke andar aakhri line ko 2 escape chahiye, har quote ke liye ek. Output me har escape 1 character ban jaata hai.

### Brute force

Mushkil hisson ko chhote tukdon se banao, taaki aankh se kabhi ginna na pade. Box ka kinaara `"+" + "-" * 16 + "+"` hai. Title `"| " + "Chai Stall" + " " * 5 + "|"` hai. Tab code 9 wala character hai aur quote code 34 wala. 6 line jodo aur chhaapo.

```text
edge  ← "+" + 16 dashes + "+"
title ← "| " + "Chai Stall" + 5 spaces + "|"
PRINT edge, title, edge
PRINT "Item:" + char(9) + item
PRINT "Total:" + char(9) + "Rs. " + p + "/-"
PRINT char(34) + "Thank you, visit again!" + char(34)
```

Ye safe hai, par isme repetition aur character codes chahiye, jo aapne abhi nahi dekhe. Ye khud receipt se padhne me bhi mushkil hai.

### Optimal

6 print statement likho aur escapes use karo. C++ me: `cout << "\"Thank you, visit again!\"" << "\n";`. Java me: `System.out.println("Total:\tRs. " + p + "/-");`. C me `printf("Total:\tRs. %d/-\n", p);` line 5 ek call me sambhal leta hai.

```text
PRINT "+----------------+"
PRINT "| Chai Stall     |"
PRINT "+----------------+"
PRINT "Item:\t" + item
PRINT "Total:\tRs. " + p + "/-"
PRINT "\"Thank you, visit again!\""
```

**Ek galat raasta.** Aap code me line 6 `"Thank you, visit again!"` type karte ho aur output me quotes nahi aate. Code ke quotes ne bas ye bataya ki string kahan shuru aur kahan khatam hoti hai. Quote chhapne ke liye use escape karna padta hai: `"\"Thank you, visit again!\""`. **Seekh: bahar ke quotes code ke hain; escape kiye quotes output ke.**

**Ek aur galat raasta.** JavaScript ya Java me koi `"Item:\\t"` likhta hai. Double backslash ek asli backslash chhaapta hai, uske baad letter `t`. Line me `Item:\tSamosa` saade text ki tarah dikhta hai, tab bilkul nahi. Ek backslash escape banata hai; do backslash ek backslash banate hain.

> **Note:** Python me `print("Total:\tRs.", p, "/-")` commas ki wajah se `/-` se pehle space daal deta hai. Line 5 `+` aur `str(p)` se banao, taaki `/-` number ke turant baad aaye.

## Code likho

Submit se pehle checklist:

- Kya line 1 aur 3 me bilkul 16 dash hain?
- Kya line 2 me `Chai Stall` ke baad bilkul 5 space, phir `|` hai?
- Kya line 4 aur 5 me `\t` hai, tab ke pehle ya baad koi space nahi?
- Kya `Rs.` ke baad ek space hai aur `/-` se pehle koi space nahi?
- Kya line 6 `\"` se 2 asli double quotes chhaapti hai?
- Bilkul 6 line, aur kuch nahi?

[[code-tabs]]

> **Note:** Jab output me kai fixed lines hon, pehle unhe likho aur program ek baar chalao. Input wali lines jodne se pehle fixed hissa statement se milaao. Chhote kadam, chhote bugs.

## Jaancho aur seekho

Chalo sample `Samosa 20` par code ka dry run karte hain.

[[visual:receipt-dry-run]]

| Kadam | item | p | chhapi line |
|---|---|---|---|
| read | `Samosa` | 20 | 0 |
| box | `Samosa` | 20 | 3 (box) |
| item | `Samosa` | 20 | 4 (`Item:`, tab, `Samosa`) |
| total | `Samosa` | 20 | 5 (`Total:`, tab, `Rs. 20/-`) |
| thanks | `Samosa` | 20 | 6 (quotes wali line) |

**Time complexity (samay) kya hai?** O(L), jahan L item ke naam ki lambai hai (zyada se zyada 12). Baaki sab fixed aur chhota hai.

**Space complexity kya hai?** Seedhe print se O(1) extra. Brute force lines rakhta hai, jo O(L) hai.

**Dilchasp observations.**

- Ek output me 3 tarah ke tricky characters aaye: tabs, quotes aur andar ke space. Har ek ko apna dhyaan chahiye.
- Escape code me 2 characters aur output me 1 character hai.
- Box tasveer jaisa dikhta hai, par judge ke liye ye bas 18 characters ki 3 strings hai.

**Aam galtiyan.**

- Line 6 par quotes nahi, ya double ki jagah single quotes.
- Tab ki jagah space type karna.
- `\t` ki jagah `\\t`.
- 15 ya 17 dash, ya line 2 me 4 ya 6 space.
- `/-` se pehle space, aksar Python ke commas wale `print` se.

**Related sawaal.** Line ke andar ke space ke liye `pipe-row-record` dekho, aur line ginne ke liye `blank-line-letter`.

**Interview follow-up.** Agar receipt ko backslash chhapna ho, jaise `C:\stall\bills`? Tab har backslash ke liye `\\` likho. Ye `\"` wala hi idea hai: jis character ka khaas matlab hai, use escape karo.

**Escapes mushkil characters ko aasaan banate hain: tab ke liye `\t`, quote ke liye `\"`, aur baaki aap gino.**
