## Samasya

**Gupta Sir har quiz result hall ki screen par ek chhoti text table ki tarah dikhate hain. Fixed header `| Roll | Name | Marks |` aur isi tarah bani ek row chhapo, har value ke dono taraf bilkul ek space ke saath.**

```text
Input:  7 Ravi 88
Output: | Roll | Name | Marks |
        | 7 | Ravi | 88 |
```

Pipes aur spaces hi ise table banate hain. Inme se har ek ginti me hai.

## Samasya samjho

Pichhle sawaalon me separator ek character tha. Yahan do values ke beech ka separator 3 characters ka hai: ek space, ek pipe aur ek space. Aur line ke dono end par bhi ek pipe hai.

> **Note:** ` | ` ko ek unit ki tarah padho: space, pipe, space. Tab row zor se bolna aasaan hai: pipe-space, roll, space-pipe-space, name, space-pipe-space, marks, space-pipe.

**Input.** Ek line: roll number, naam aur marks. Starter ne inhe pehle hi `roll`, `name` aur `marks` me padh liya hai.

- Roll kitna bada hai? 1 se 999 tak, yaani 1 se 3 digits.
- Kya marks 0 ho sakte hain? **Haan.** Marks 0 se 100 tak hain, aur 0 `0` ki tarah chhapta hai.
- Kya naam me space ho sakta hai? **Nahi.** Ye 1 se 15 letters ka ek shabd hai.

**Output.** Bilkul 2 line.

1. Header. Ye kabhi nahi badalta: `| Roll | Name | Marks |`.
2. Row: `| `, roll, ` | `, naam, ` | `, marks, ` |`.

Niyam dekhne ke liye header ke characters gino. Ye `|` aur ek space se shuru hota hai. Har shabd ke baad ek space aur ek `|` aata hai. Yaani har shabd ke baayein bilkul ek space aur daayein bilkul ek space. Row bhi isi niyam par chalti hai.

Pehle pipe se pehle koi space nahi. Aur line aakhri pipe par khatam hoti hai. Judge uske baad ka space maaf kar dega, par is par bharosa mat karo.

**Process.** Kuch nahi. Hum fixed tukde aur variables sahi order me jodte hain.

Pehla plan:

```text
READ roll, name, marks          (already done by the starter)
PRINT "| Roll | Name | Marks |"
PRINT "| " + roll + " | " + name + " | " + marks + " |"
```

## Hal tak pahuncho

**Udaharan 1:** `7 Ravi 88` → `| 7 | Ravi | 88 |`

Kyun ye example? Ye pehla sample hai. Chhoti values se har space ginna aasaan hai.

**Udaharan 2:** `142 Shabnam 100` → `| 142 | Shabnam | 100 |`

Kyun ye example? Lambi values se kuch columns me row header se lambi ho jaati hai. Columns line up karne ke liye hum space **nahi** jodte. Niyam hai har taraf ek space, value kuch bhi ho.

**Udaharan 3:** `1 A 0` → `| 1 | A | 0 |`

Kyun ye example? Sabse chhoti values, aur 0 marks. Kuch beginners sochte hain 0 matlab "kuch nahi chhapna". Ye asli value hai aur dikhni chahiye.

**Udaharan 4:** `5 Name 50` → `| 5 | Name | 50 |`

Kyun ye example? Naam header ke ek shabd jaisa hai. Ye dikhata hai ki header fixed text hai aur row variables se aati hai.

Dry run me hum Udaharan 1 follow karte hain.

**Observations.**

- Header aur row ek hi niyam se bante hain. Sirf cells alag hain.
- Har line me 4 pipes hain: ek shuru me, ek end par, aur 3 columns ke beech 2.
- Har line me 6 space hain, har cell ke 2.

### Brute force

Har line ko 3 cells maano. Line `|` se shuru karo. Phir har cell ke liye ek space, cell, ek space aur `|` jodo. Pehle header ke cells ke liye karo, phir row ke cells ke liye.

```text
FOR each cells in [["Roll","Name","Marks"], [roll, name, marks]]:
    line ← "|"
    FOR each cell in cells:
        line ← line + " " + cell + " " + "|"
    PRINT line
```

Ye header ko usi code se banata hai jisse row, isliye dono kabhi alag nahi ho sakte. Chaudi tables ke liye ye badhiya idea hai. Ek fixed header aur ek row ke liye ye zaroorat se zyada hai.

### Optimal

Header ek fixed string ki tarah chhapo. Phir 7 tukde jod kar row ek line me chhapo. C me: `printf("| %d | %s | %d |\n", roll, name, marks);`. C++ me har tukde ke liye `<<` use karo. Java me `System.out.println` ke andar `+` use karo.

```text
PRINT "| Roll | Name | Marks |"
PRINT "| " + roll + " | " + name + " | " + marks + " |"
```

**Ek galat raasta.** Python me aap likh sakte ho `print("| ", roll, " | ", name, " | ", marks, " |")`. Ye sahi lagta hai, kyunki har string me pehle se space hain. Par commas wala `print` cheezon ke beech **apna** space bhi daalta hai. To har gap me 2 space ho jaate hain: `|  7  |  Ravi  |  88  |`. Judge Wrong Answer kehta hai. **Seekh: jab space maayne rakhte hon, tukde khud jodo, ya Python me `sep=""` use karo.**

**Ek aur galat raasta.** Kuch log marks ke baad ruk jaate hain aur closing ` |` bhool jaate hain. Tab row me 4 ki jagah 3 pipes hote hain. Hall ki screen par table toot jaati hai. Judge par line expected se chhoti hoti hai.

> **Note:** Header haath se copy karna chhoti typo ki aam jagah hai, jaise bina space ke `Marks|`. Ise seedhe statement se copy karo, phir gino: 4 pipes aur 6 space.

## Code likho

Submit se pehle checklist:

- Kya header me 4 pipes aur bilkul 6 space hain?
- Kya row `| ` se shuru aur ` |` par khatam hoti hai?
- Kya `roll`, `name` aur `marks` ke dono taraf bilkul ek space hai?
- Python me, kya maine commas wale `print(a, b, c)` se bacha, ya `sep=""` lagaya?
- Kya 0 marks `0` ki tarah chhapte hain?

[[code-tabs]]

> **Note:** `printf` aur `+` se poori line ek jagah dikhti hai. Kai lines me faile chhote-chhote prints ke mukable isme space check karna bahut aasaan hai.

## Jaancho aur seekho

Chalo sample `7 Ravi 88` par code ka dry run karte hain.

[[visual:pipe-dry-run]]

| Kadam | roll | name | marks | kya hota hai |
|---|---|---|---|---|
| read | 7 | `Ravi` | 88 | values variables me hain |
| header | 7 | `Ravi` | 88 | fixed header taiyaar hai |
| row | 7 | `Ravi` | 88 | row 4 pipes ke saath bani |
| print | 7 | `Ravi` | 88 | pehle header, phir row chhapi |

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 15). Roll aur marks me zyada se zyada 3 digits hain.

**Space complexity kya hai?** Row string ke liye O(L), ya tukde seedhe chhaapo to O(1) extra.

**Dilchasp observations.**

- Plain text me table bas characters hai: pipes, space aur values. Koi jaadu nahi, sirf exact output.
- Pipe ke bagal ka space table ko logon ke liye padhne layak banata hai. Judge use bas ek aur character ki tarah padhta hai.
- Header aur row ko ek hi niyam se likhna, jaise brute force karta hai, isi tarah asli report programs columns ki gadbad se bachte hain.

**Aam galtiyan.**

- Pipes ke bagal me space nahi.
- Ek gap me 2 space, aksar Python ke commas wale `print` se.
- Closing pipe chhoot jaana.
- Header me typo, jaise `Marks|`.
- Row ko header ke neeche "line up" karne ke liye space jodna.

**Related sawaal.** `tab-separated-bill` se milaao, jahan ek tab separator hai. Phir `receipt-box` try karo, jo ek output me pipes, dash, tabs aur quotes milata hai.

**Interview follow-up.** Agar columns line up karne hon, naam hamesha 15 characters chauda? Tab naam ko space se ek fixed width tak bharna padega. Ye bhi format ka niyam hai, aur width formatting aap S1 me dekhoge.

**Line ke andar ke space jawab ka hissa hain: har baar, har taraf ek.**
