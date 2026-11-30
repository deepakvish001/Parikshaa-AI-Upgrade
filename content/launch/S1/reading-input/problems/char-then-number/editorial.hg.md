## Samasya

**School photo day par har student ek slip laata hai jisme ek line par section letter aur roll number hai, jaise `C 17`. Dono padho aur `Section <c>, roll <r>` chhapo.**

```text
Input:  C 17
Output: Section C, roll 17
```

Do values, ek line, do alag types. Sabak hai har value ke liye sahi read chunna: letter ke liye ek character, number ke liye ek `int`.

## Samasya samjho

Pehle reading table banao.

| Value | Kahan | Type | C++ me read | Java me read |
|---|---|---|---|---|
| section | line 1, pehle | ek character `A`–`Z` | `cin >> section` (ek `char`) | `in.next().charAt(0)` |
| roll | line 1, space ke baad | `int`, 1 se 200 | `cin >> roll` | `in.nextInt()` |

- Letter hamesha `A` se `Z` tak ka capital letter hai.
- Roll number 1 se 200 tak hai. Isme 1, 2 ya 3 digits ho sakte hain. `int` ise aaraam se rakhta hai.
- Dono ke beech bilkul ek space hai.

**Output.** Ek line: `Section`, ek space, letter, ek comma, ek space, `roll`, ek space, number.

> **Note:** `char` bilkul **ek** character rakhta hai. Section ke liye ye perfect hai, aur roll number ke liye galat, kyunki `17` 2 characters hai aur `200` 3. Har value ko wo type chahiye jo uske sabse bade case me fit ho.

## Hal tak pahuncho

Chalo kuch slips haath se try karte hain.

**Udaharan 1:** `C 17` → `Section C, roll 17`

Kyun ye example? Ye pehla sample hai. Roll number me 2 digits hain, isliye jo bhi program ise `char` me rakhta hai wo sirf `1` rakhta hai.

**Udaharan 2:** `H 104` → `Section H, roll 104`

Kyun ye example? Ye doosra sample hai, 3 digit ke roll number ke saath. Jo program ek tay position ka character padhta hai use phir sirf `1` milta hai.

**Udaharan 3:** `A 1` → `Section A, roll 1`

Kyun ye example? Ye sabse chhoti slip hai: pehla letter aur roll number 1. Yahan `char` wala roll number bhi sahi jawab chhaapta hai. Isi liye 1 digit ka test roll read ke baare me kuch saabit nahi karta.

**Udaharan 4:** `Z 200` → `Section Z, roll 200`

Kyun ye example? Ye sabse badi slip hai: aakhri letter aur sabse bada roll number. Har range ke dono siron ko test karna wo aadat hai jo type bugs pakadti hai.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- Letter pehle aata hai aur number baad me. Reads ko isi kram ko follow karna hai.
- `char` read character se pehle ke space aur newlines skip karta hai, bilkul number read ki tarah. Isliye reads ko exact spacing se fark nahi padta.

### Brute force

Sabse seedha tareeka line ko saada text maanta hai. Letter position 0 ka character hai. Roll number space ke baad ka har digit hai, ek-ek karke copy kiya hua.

```text
line ← the whole line, as text
section ← line[0]
roll ← ""
FOR each character ch after position 1:
    IF ch is a digit: roll ← roll + ch
PRINT "Section ", section, ", roll ", roll
```

Ye chalta hai, par ye exact layout par nirbhar hai. Agar slip me 2 space hote, ya letter se pehle ek space, to position 0 galat hoti. Ye roll number ko kabhi asli number bhi nahi banata.

### Optimal

Har value ke liye ek read, sahi type ke saath:

```text
section ← read one char
roll    ← read an int
PRINT "Section " + section + ", roll " + roll
```

C++ me ye `char section; cin >> section;` aur phir `int roll; cin >> roll;` hai. Java me `in.next()` word `C` deta hai, aur `.charAt(0)` uska pehla character leta hai.

**Ek galat raasta.** Learner `char section, roll; cin >> section >> roll;` likhta hai, dono ko `char` me daal kar kyunki "dono ek hi slip par hain". Doosra read sirf agla ek character leta hai, `1`, aur `7` bina padhe chhod deta hai. Output `Section C, roll 1` theek dikhta hai, par galat hai. **Seekh: type value se chuno, uske padosi se nahi.**

**Ek aur galat raasta.** Java me learner pehle number padhta hai: `in.nextInt()` aur phir letter. `nextInt` ko word `C` milta hai, jo number nahi hai, isliye `Integer.parseInt` exception throw karta hai aur program crash ho jaata hai. Statement se alag kram me padhne se values galat dabbon me jaati hain, ya program ruk jaata hai.

> **Note:** C me `scanf(" %c %d", &section, &roll)` likho. `%c` se pehle ka space zaroori hai: akela `%c` whitespace skip **nahi** karta, `%d` aur `%s` ke ulat. Yahan letter line me pehle hai, isliye space ke bina bhi chalta hai, par space ise kisi bhi pichhle read ke baad safe banata hai.

## Code likho

Submit se pehle ye check karo:

- Kya section ek `char` (ya 1 letter ki string) hai, aur roll number ek `int`?
- Kya maine pehle letter aur phir number padha?
- Java me, kya maine letter ke liye `in.next().charAt(0)` aur number ke liye `in.nextInt()` use kiya?
- C me, kya maine letter ke liye `%c` aur number ke liye `%d` use kiya, `%c` se pehle space ke saath?
- Kya output bilkul `Section C, roll 17` hai, capital S, letter ke baad comma aur small r ke saath?

[[code-tabs]]

> **Note:** Python aur JavaScript me line ko whitespace par split karne se 2 tokens milte hain, `C` aur `17`. Pehla pehle se hi 1 letter ki string hai. Sirf doosre ko number banana hai, aur woh bhi tab jab usse hisaab karna ho.

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:photo-slip-dry-run]]

| Kadam | section | roll | chhapa |
|---|---|---|---|
| read-section | `C` | – | – |
| read-roll | `C` | 17 | – |
| print | `C` | 17 | `Section C, roll 17` |

Ab `char roll` ke saath table dobara chalao. read-roll wali row `1` dikhati hai, aur `7` input me bina padhe reh jaata hai. Print wali row phir galat `1` copy karti hai. Bahut chhota chuna gaya type value ko padhte hi tod deta hai.

**Time complexity (samay) kya hai?** O(1). Hum 2 chhoti values padhte hain aur ek chhoti line chhaapte hain, input kuch bhi ho.

**Space complexity kya hai?** O(1): ek `char` aur ek `int`.

**Dilchasp observations.**

- `char` us value ke liye sahi hai jo hamesha bilkul ek character ho, aur usse lambi kisi cheez ke liye nahi.
- 1 digit ka roll number `char` bug chhupa deta hai. 2 aur 3 digits wale tests use dikhate hain.
- Tay positions se padhna tabhi tak chalta hai jab tak layout kabhi na badle. Token reads positions par nirbhar nahi.

**Aam galtiyan.**

- Roll number ko `char` me rakhna.
- Letter se pehle number padhna.
- C me kisi pichhle read ke baad `scanf("%c")`, jo letter ki jagah bachi newline utha leta hai.
- Bina comma ke `Section C roll 17` likhna, ya capital R ke saath `Roll`.

**Related sawaal.** Wapas `values-across-lines` par jao aur phir dekho ki reads space aur newlines kaise skip karte hain. Phir `phone-and-pin-long` try karo, jahan 2 numbers ek line baant-te hain aur unme se ek `int` ke liye bahut bada hai.

**Interview follow-up.** Agar slip me space na hota, jaise `C17`? C++ me `cin >> section >> roll` phir bhi chalta hai: `char` read `C` leta hai, aur `int` read `17` se aage badhta hai. Java me `in.next()` poora word `C17` deta, isliye letter ke liye `charAt(0)` lete aur baaki ko number banate. Ek hi input ko alag languages me alag reads chahiye ho sakte hain.

> **Note:** Jab value ek character ho, to reading table me likho: "char". Jab wo number ho, uske saath uski sabse badi value likho. Ye 2 notes types tay karte hain.

**Ek value, ek read, ek type jo use fit ho: section letter ke liye `char`, roll number ke liye `int`.**
