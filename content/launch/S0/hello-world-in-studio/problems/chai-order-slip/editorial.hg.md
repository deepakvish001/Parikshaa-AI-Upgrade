## Samasya

**Munna ki chai stall har customer ko ek chhoti kaagaz ki slip deti hai. Ek naam aur cups ki ginti ke liye program ko 3 line chhapni hain: `Order for: <name>`, `Cups: <cups>` aur `Thank you!`.**

```text
Input:  Ravi 2
Output: Order for: Ravi
        Cups: 2
        Thank you!
```

Output me 3 line hain. Customer-customer me sirf naam aur number badalte hain.

## Samasya samjho

Is chapter ka ye pehla sawaal hai jisme output ki ek se zyada line hain. Input, process aur output dhoondho, aur dhyaan se dekho ki har line kahan khatam hoti hai.

> **Note:** Nayi line ek asli character hai, `\n`. Judge ke liye line 2 par `Cups: 2` aur line 1 ke end me `Cups: 2` alag outputs hain, chahe shabd same hon.

**Input.** Ek line me do values, jo starter pehle hi padh chuka hai:

- `name`: English letters ka ek shabd, 1 se 20 letters lamba.
- `cups`: 1 se 50 tak ka ek poora number.

Input ke baare me kuch sawaal:

- Kya cups ki ginti 0 ho sakti hai? **Nahi.** Zero cup ke liye koi slip nahi banata. Sabse chhoti value 1 hai.
- Kya naam kisi bhi case me ho sakta hai, jaise `pRiYa`? **Haan.** Hum use waisa hi chhaapte hain jaisa type hua.
- Kya input me shabd `Cups` hai? **Nahi.** Input me sirf naam aur number hain. Slip ke shabd hamara program deta hai.

**Output.** Bilkul 3 line, isi order me:

1. `Order for: ` aur phir naam. `for` ke turant baad colon hai, phir ek space.
2. `Cups: ` aur phir number. Phir se colon, phir ek space.
3. `Thank you!`, jo sabke liye same hai.

**Process.** Hum kuch calculate nahi karte. Hum 2 labels values ke saath aur 1 fixed line chhaapte hain. Yahan skill lines ki hai: har print ko apni line khatam karni hai.

Solution ki shakal:

```text
READ name, cups      (already done by the starter)
PRINT "Order for: " + name
PRINT "Cups: " + cups
PRINT "Thank you!"
```

## Hal tak pahuncho

Chalo kuch slips haath se likhte hain.

**Udaharan 1:** `Ravi 2` → `Order for: Ravi`, `Cups: 2`, `Thank you!`

Kyun ye example? Ye sample hai. Ye saari 3 line aur exact labels dikhata hai.

**Udaharan 2:** `Meenakshi 15` → `Order for: Meenakshi`, `Cups: 15`, `Thank you!`

Kyun ye example? Naam lamba hai aur number me 2 digits hain. Labels aur aakhri line bilkul waisi hi rehti hain.

**Udaharan 3:** `Ravi 3` → `Order for: Ravi`, `Cups: 3`, `Thank you!`

Kyun ye example? Isme naam sample wala hi hai par number alag hai. Jo program sample se `Cups: 2` type kar de, wo yahan galat ginti chhapega.

**Udaharan 4:** `Q 50` → `Order for: Q`, `Cups: 50`, `Thank you!`

Kyun ye example? Isme sabse chhota naam aur sabse bada number hai. Dono limits ek saath.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- Line 3 kabhi nahi badalti. Use seedha fixed text ki tarah chhaap sakte ho.
- Line 1 aur 2 ka pattern same hai: ek label, ek colon, ek space, ek value.
- Input ka order (pehle naam, phir cups) output ke order jaisa hi hai. Isse sawaal dikhne se aasaan hai, par phir bhi inhe mix mat karna.

### Brute force

Ek bahut seedha tareeka hai har line ko ek-ek character banana, 3 bani hui lines ek list me rakhna, aur phir list ko line-by-line chhapna.

```text
lines ← empty list
first ← "Order for: " then each letter of name
second ← "Cups: " then each digit of cups
add first, second, "Thank you!" to lines
FOR each line in lines: PRINT line
```

Ye sahi hai. Par kaam ke hisaab se bahut zyada code hai. Isse structure saaf dikhta hai: **3 alag line, har ek apne line end ke saath chhapi.**

### Optimal

3 print statement use karo, har line ke liye ek. Python me har `print` line aapke liye khatam kar deta hai. C++ me har line `"\n"` se khatam karo. Java me `System.out.println` 3 baar use karo. C me 3 `printf` calls, har ek `\n` par khatam.

```text
PRINT "Order for: " + name
PRINT "Cups: " + cups
PRINT "Thank you!"
```

**Ek galat raasta.** Java me beginner `System.out.println` ki jagah `System.out.print` likh deta hai. Dono text chhaapte hain, par sirf `println` line khatam karta hai. Slip ek hi line me `Order for: Ravi Cups: 2 Thank you!` ban kar nikalti hai. Judge Wrong Answer kehta hai kyunki output me 1 line hai, 3 nahi. **Seekh: jaano ki aapki language me kaunsa print line khatam karta hai.**

**Ek aur galat raasta.** Koi label yaad se copy karta hai aur `Order for Ravi` likhta hai, bina colon. Padhne me theek hai, par ek character kam hai, isliye line match nahi hoti.

**Aur ek.** Sample dekh kar beginner `printf("Cups: 2\n")` likh deta hai. Ye pehla sample pass karta hai. Doosre sample par fail hota hai, jahan jawab `Cups: 15` hai, aur har us hidden test par jisme ginti alag hai.

> **Note:** Judge line ke end ke space aur output ke bilkul end ki khaali lines ignore karta hai. Beech me chhoota line break wo kabhi ignore nahi karta.

## Code likho

Submit se pehle check karo:

- Kya main bilkul 3 line chhaap raha hoon?
- Kya `Order for` aur `Cups` ke baad colon aur ek space hai?
- Kya maine variables `name` aur `cups` use kiye, sample ki values nahi?
- Kya `Thank you!` ki spelling bilkul sahi hai, capital `T` aur `!` ke saath?
- Kya maine kuch aur nahi chhapa, jaise shuru me khaali line?

[[code-tabs]]

## Jaancho aur seekho

Chalo sample `Ravi 2` par code ka dry run karte hain.

[[visual:slip-dry-run]]

| Kadam | name | cups | ab tak chhapa |
|---|---|---|---|
| read | `Ravi` | 2 | – |
| order | `Ravi` | 2 | `Order for: Ravi` |
| cups | `Ravi` | 2 | 2 line, aakhri `Cups: 2` |
| thanks | `Ravi` | 2 | 3 line, aakhri `Thank you!` |

**Time complexity (samay) kya hai?** O(L), jahan L output ki kul lambai hai. Sabse lambi slip me naam ke 20 letters aur ginti ke 2 digits hain, yaani lagbhag 50 characters. Ye bahut chhota hai.

**Space complexity kya hai?** 3 seedhe print ke saath O(1) extra. Brute force lines ko list me rakhta hai, jo O(L) hai.

**Dilchasp observations.**

- `Cups: ` jaisa label fixed text hai, aur uske baad ki value variable hai. Zyaadatar asli reports, bill aur slip aise hi jodon se bante hain.
- Print statements ki ginti lines ki ginti ke barabar honi zaroori nahi, par line ends ki ginti barabar honi chahiye. Ek print jisme 2 `\n` hon, wo bhi 3 line bana sakta hai.
- Python ka `print("Cups:", cups)` 2 items ke beech khud ek space daal deta hai. Usse bhi `Cups: 2` milta hai. Agar aap apna space bhi jodo, to 2 space ho jaate hain.

**Aam galtiyan.**

- Java me `println` ki jagah `print`, to saara text ek line me aa jaata hai.
- Colon chhoot gaya, ya colon ke baad space nahi.
- Sample se ginti hard-code kar di.
- `Thankyou!` ya `thank you!` likh diya.
- Lines kisi aur order me chhaap di.

**Related sawaal.** `cricket-score-line` try karo (ek line me numbers aur slash), phir `birthday-banner` (naam aur umar ke saath 2 line).

**Interview follow-up.** Agar har cup 12 rupaye ka ho aur slip par total dikhana ho to? Tab process kadam khaali nahi rehta: chhapne se pehle `cups` ko 12 se guna karte ho. Arithmetic aap aage ke chapter me seekhoge.

> **Note:** Jab output ki kai line hon, code ko sample par chalao aur upar se line-by-line milao. Jo pehli line alag hai, wahi batati hai bug kahan hai.

**Output ki har line ko apna line end chahiye: statement me lines gino, phir apne output me gino.**
