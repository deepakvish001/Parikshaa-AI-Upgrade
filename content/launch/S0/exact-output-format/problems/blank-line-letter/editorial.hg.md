## Samasya

**Mrs. Dubey ki result chitthi me 5 line hain: student ke naam ke saath greeting, ek khaali line, ek vaakya, ek aur khaali line, aur shabd `Principal`. Naam pehle se padha hua hai. Chitthi bilkul sahi chhapo.**

```text
Input:  Ritika
Output:
Dear Ritika,

Your result is ready.

Principal
```

2 khaali line jawab ka hissa hain. Ye sajavat nahi hain.

## Samasya samjho

Zyaadatar beginners wahi line ginte hain jo dikhti hain. Yahan 5 me se 2 line par kuch nahi hai, phir bhi wo ginti me aati hain.

> **Note:** Khaali line ek newline hai jiske pehle kuch nahi. Usme 0 characters hain, phir ek newline. Judge use asli line maanta hai, aur check karta hai ki wo sahi jagah par hai.

**Input.** Ek shabd: student ka naam, 1 se 20 English letters. Starter ne ise pehle hi `name` me padh liya hai.

- Kya naam kisi bhi case me ho sakta hai? **Haan.** Hum ise waisa hi chhaapte hain jaisa type hua.
- Kya isme space ho sakta hai? **Nahi.** Ye ek shabd hai.

**Output.** Chalo har line ko number dete hain, khaali line bhi:

| Line | Us par kya hai |
|---|---|
| 1 | `Dear `, naam, ek comma |
| 2 | kuch nahi |
| 3 | `Your result is ready.` |
| 4 | kuch nahi |
| 5 | `Principal` |

Line 1 dhyaan se dekho. `Dear` ke baad ek space, phir naam, phir naam ke turant baad comma. Comma se pehle koi space nahi. Line 3 full stop par khatam hoti hai.

**Process.** Koi calculation nahi. Hum order me 5 line chhaapte hain. Line 2 aur 4 sirf ek newline hain.

Pehla plan:

```text
READ name                     (already done by the starter)
PRINT "Dear " + name + ","
PRINT an empty line
PRINT "Your result is ready."
PRINT an empty line
PRINT "Principal"
```

## Hal tak pahuncho

**Udaharan 1:** `Ritika` → `Dear Ritika,`, khaali, `Your result is ready.`, khaali, `Principal`

Kyun ye example? Ye sample hai, aur dono gap ke saath poori 5 line dikhata hai.

**Udaharan 2:** `A` → `Dear A,` aur uske baad wahi 4 line

Kyun ye example? Sabse chhota naam. Comma ab bhi naam ke turant baad aata hai, isliye line 1 hai `Dear A,`.

**Udaharan 3:** `Principal` → `Dear Principal,` … `Principal`

Kyun ye example? Naam aakhri line jaisa hi hai. Ye saabit karta hai ki line 5 fixed text hai aur input se uska koi lena-dena nahi.

**Udaharan 4:** 4 line wala ek galat output: `Dear Ritika,`, khaali, `Your result is ready.`, `Principal`

Kyun ye example? Doosra gap bhoolne par yahi milta hai. Jaldi me dekho to theek lagta hai, par line 4 khaali honi chahiye aur yahan wo `Principal` hai. Judge ise turant pakad leta hai.

Dry run ke liye hum Udaharan 1 lenge.

**Observations.**

- 3 line me text hai aur 2 line khaali hain. Kul milaakar hume 5 newline chahiye.
- Input sirf line 1 use karti hai.
- Extra khaali line utni hi galat hai jitni chhooti hui. Ginti bilkul sahi honi chahiye.

### Brute force

Chitthi ko 5 strings ki list ki tarah rakho. Har khaali line ke liye khaali string `""` use karo. Phir list par chalo aur har string ke baad ek newline chhaapo.

```text
lines ← ["Dear " + name + ",", "", "Your result is ready.", "", "Principal"]
FOR each line in lines:
    WRITE line
    WRITE newline
```

Chitthi ko data ki tarah dekhne ka ye achha tareeka hai: 5 cheezein, unme se 2 khaali. Ye zaroorat se thoda lamba hai, par isse line ki ginti bahut saaf ho jaati hai.

### Optimal

Order me 5 print statement likho. C++ me khaali line `cout << "\n";` hai. Java me ye `System.out.println();` hai, andar kuch nahi. C me ye `printf("\n");` hai.

```text
PRINT "Dear " + name + ","
PRINT ""
PRINT "Your result is ready."
PRINT ""
PRINT "Principal"
```

**Ek galat raasta.** Java me koi greeting ke baad gap chahta hai aur likhta hai `System.out.println("Dear " + name + ",\n");`. Phir safe rehne ke liye `System.out.println();` bhi likh deta hai. Par `println` pehle hi line khatam kar deta hai. Text ke andar ka `\n` ek khaali line banata hai, aur khaali `println()` doosri. Ab pehle gap me 2 khaali line hain, aur judge Wrong Answer kehta hai. **Seekh: Java me line khatam karne ke liye ya to `println` use karo ya `\n`, dono nahi.**

**Ek aur galat raasta.** Python me `print("Dear", name, ",")` har do cheezon ke beech space daal deta hai. Output `Dear Ritika ,` aata hai, comma se pehle space ke saath. Tukde khud `+` se jodo, taaki har space aap tay karo.

> **Note:** "Line ke end par space" ko judge aksar maaf kar dete hain. Beech me chhooti ya extra khaali line kabhi maaf nahi hoti, kyunki wo uske baad ki har line ko khiska deti hai.

## Code likho

Submit se pehle checklist:

- Kya maine bilkul 5 line chhapi, aur kya line 2 aur 4 khaali hain?
- Kya `Dear` ke baad ek space hai aur comma se pehle koi space nahi?
- Kya line 3 full stop par khatam hoti hai?
- Java me, kya maine `println` ke andar `\n` daalne se bacha?
- Kya maine `name` use kiya, sample ka naam nahi?

[[code-tabs]]

> **Note:** Poori chitthi `\n` wali ek string me bhi chhap sakti hai, jaise `"Dear " + name + ",\n\nYour result is ready.\n\nPrincipal"`. Har `\n\n` ek line end aur ek khaali line deta hai. 5 alag print check karne me aasaan hain, isliye yahan wahi use karte hain.

## Jaancho aur seekho

Chalo sample `Ritika` par code ka dry run karte hain.

[[visual:letter-dry-run]]

| Kadam | name | ab tak chhapi line |
|---|---|---|
| read | `Ritika` | 0 |
| greet | `Ritika` | 1 (`Dear Ritika,`) |
| body | `Ritika` | 3 (khaali line, phir `Your result is ready.`) |
| sign | `Ritika` | 5 (khaali line, phir `Principal`) |

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 20). Baaki line fixed aur chhoti hain.

**Space complexity kya hai?** Tukde seedhe chhaapo to O(1) extra. Brute force 5 line rakhta hai, jo O(L) hai.

**Dilchasp observations.**

- Khaali line sabse chhoti line hai: bas ek newline. Phir bhi ye poora output badal deti hai.
- Java me `println` aur `\n` line khatam karne ke do tareeke hain. Galti se dono mila dena extra khaali line ki sabse aam wajah hai.
- Khaali line samet line ginna ek jaldi wala check hai jo aap har submit se pehle kar sakte ho.

**Aam galtiyan.**

- Ek khaali line chhoot jaana.
- Jahan ek khaali line chahiye wahan do.
- Comma chhoot jaana, ya usse pehle space.
- Full stop ke bina `Your result is ready`.
- Khaali line par ek space. Bahut se judge ise maaf kar dete hain, par is par bharosa mat karo.

**Related sawaal.** Har line me ek value ki practice ke liye `line-per-value` try karo, phir `receipt-box`, jahan fixed lines, tabs aur quotes sab ek output me milte hain.

**Interview follow-up.** Agar school `Principal` se pehle signature ki jagah ke liye 2 khaali line chahta? Tab wahan ek aur newline chhaapo. Bilkul utna jitna format maange, na zyada na kam.

**Har line gino, khaali line bhi: khaali line bhi output ki asli line hai.**
