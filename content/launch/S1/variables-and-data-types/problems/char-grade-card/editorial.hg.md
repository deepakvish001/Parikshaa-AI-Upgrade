## Samasya

**Ek coaching centre har student ke liye grade card chhaapta hai. Naam `name` me hai aur grade ka letter `grade` naam ke ek `char` me. Ek line me `<name> got grade <grade>` chhapo.**

```text
Input:  Meera B
Output: Meera got grade B
```

Pehle naam `Meera` aata hai, phir fixed shabd ` got grade `, phir letter `B`.

## Samasya samjho

Ye sawaal ek type ke baare me hai: `char`. Aap ise chhapoge, aur wo ek tareeka seekhoge jisse ye aapko chaunka sakta hai.

**Input.** Ek line: ek naam, ek space, ek capital letter. Starter ne inhe pehle hi padh liya hai. C++ me letter `char grade; cin >> grade;` se padha jaata hai. Java me `char grade = in.next().charAt(0);` hai, jo agle shabd ka pehla character leta hai.

- Kya naam me space ya digit ho sakte hain? **Nahi.** Isme 1 se 20 English letters hain.
- Kya grade chhota letter, ya `A+` jaise do letter ho sakta hai? **Nahi.** Ye bilkul `A`, `B`, `C`, `D`, `E`, `F` me se ek hai.
- Kya naam kisi bhi case me ho sakta hai, jaise `SAANVI` ya `iRfAn`? **Haan.** Hum ise bilkul waisa hi chhaapte hain jaisa type hua.

**Output.** Ek line, 3 tukdon me:

1. Naam, bina badle.
2. Fixed text ` got grade `: ek space, `got`, ek space, `grade`, ek space.
3. Grade ka letter, uske baad kuch nahi.

**Process.** Sirf jodna. Skill ye pakka karna hai ki char **letter** ki tarah bahar aaye.

> **Note:** `char` bilkul ek character rakhta hai, single quotes me likha: `'B'`. `string` double quotes me text rakhta hai: `"B"`. Screen par dono ek jaise dikhte hain, par ye alag types hain, aur C++ aur Java inhe alag tarah se treat karte hain.

Solution ki shakal ye hai:

```text
READ name, grade      (already done by the starter)
PRINT name + " got grade " + grade
```

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `Meera B` → `Meera got grade B`

Kyun ye example? Ye sample hai. Ye aam case aur exact spacing dikhata hai.

**Udaharan 2:** `K A` → `K got grade A`

Kyun ye example? Isme sabse chhota allowed naam hai, sirf 1 letter, aur pehla grade. Chhote inputs dikhate hain ki aapke space sahi jagah par hain ya nahi.

**Udaharan 3:** `iRfAn A` → `iRfAn got grade A`

Kyun ye example? Ye case ka niyam jaanchta hai. Hume naam ko `Irfan` me "theek" nahi karna. Judge ise waisa hi chahta hai jaisa type hua.

**Udaharan 4:** `Tanvi C` → `Tanvi got grade C`

Kyun ye example? Ye humara anti test hai. Agar char number ki tarah chhapa, to line `Tanvi got grade 67` ban jaati hai.

Dry run me hum Udaharan 1 follow karenge, kyunki ye wo sample hai jo aap dekh sakte ho.

**Observations.**

- Output ke sirf do tukde test se test badalte hain: naam aur letter.
- Fixed text ke **dono** taraf space hai. Koi ek bhi chhoota to do shabd jud jaate hain.
- Computer ke andar har character ek chhote number code ki tarah rakha jaata hai. `'A'` 65 hai, `'B'` 66, `'C'` 67, aur aage aise hi. `char` letter ki tarah tabhi chhapta hai jab bhasha jaanti ho ki wo char hai.

### Brute force

Sabse dhyaan wala tareeka line ko ek-ek character banata hai: naam ka har letter, ` got grade ` ke 11 characters, phir grade.

```text
out ← empty
FOR each letter c in name: add c to out
FOR each character c in " got grade ": add c to out
add grade to out
PRINT out
```

Ye sahi hai, par sawaal ki zaroorat se zyada kaam hai, aur har extra line galti ki ek aur jagah hai. Isse ek baat saaf hoti hai: **output bas 3 tukde ek line me hai.**

### Optimal

3 tukde line se chhapo. C++ me unhe `<<` se `cout` me bhejo, ya `+` se ek `string` me jodo. `string` me `+` se `char` jodne par lambi string milti hai. Java me unhe ek `String` ke andar `+` se jodo. Kyunki expression `String` se shuru hota hai, Java char ko uske letter me badal deti hai.

```text
line ← name + " got grade " + grade
PRINT line
```

**Ek galat raasta.** Kuch learners ne suna hai ki char "asal me number" hai, aur C++ me `cout << (int)grade;` likh dete hain. Ye number code chhaapta hai: `Meera got grade 66`. Judge Wrong Answer kehta hai. Seekh: **char ko khud chhapo; `int` me cast karne se letter apna code ban jaata hai.**

**Ek aur galat raasta.** Java me `grade + 0` bekaar sa lagta hai, par `char` plus `int` ek `int` hota hai. To `name + " got grade " + (grade + 0)` `66` chhaapta hai. Brackets ke bina aur ajeeb hota: `"..." + grade + 0` `B0` chhaapta hai, kyunki jodna baayein se daayein hota hai. Char ko chhedo mat.

> **Note:** Agar kabhi letter ki jagah 65 se 70 jaisa number dikhe, to aapne char ko number ki tarah chhapa hai. Cast dhoondho, ya aisa char jisme koi number joda gaya ho.

## Code likho

Input ke baad code ek line ka hai. Submit se pehle ye check karo:

- Kya `got` se pehle ek space aur `grade` ke baad ek space hai?
- Kya maine variable `grade` chhapa, sample ka fixed letter nahi?
- Kya maine char ko seedha chhapa, bina `(int)` aur bina `+ 0`?
- Kya maine naam bilkul waisa hi rakha jaisa type hua?
- C me, kya naam ka array 20 letters aur end marker ke liye kaafi bada hai? (32 safe hai.) Kya maine char ko `" %c"` se padha, `%c` se pehle space ke saath, taaki wo space chhod de?

[[code-tabs]]

> **Note:** Python me alag char type nahi hai. Ek letter bas 1 lambai ki string hai, isliye wahan ye galti isi tarah nahi ho sakti. C++ aur Java me aapko pata hona chahiye ki aap kaunsa type pakde hue ho.

## Jaancho aur seekho

Chalo sample `Meera B` par code ka dry run karte hain.

[[visual:grade-card-dry-run]]

| Kadam | name | grade | line | chhapa |
|---|---|---|---|---|
| read | `Meera` | `B` | – | – |
| build | `Meera` | `B` | `Meera got grade B` | – |
| print | `Meera` | `B` | `Meera got grade B` | `Meera got grade B` |

Dhyaan do ki `grade` poore samay letter `B` hi rakhta hai. Kisi ne uska type nahi badla. Isi liye wo `B` ki tarah chhapta hai.

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 20). L letters chhapne me L kadam lagte hain.

**Space complexity kya hai?** Judi hui line ke liye O(L). `cout << name << " got grade " << grade` se judi hui line banti hi nahi.

**Dilchasp observations.**

- `char` ek character wala ek dabba hai. Ye string se chhota aur saral hai.
- Ek hi letter `B` ya `66` dono tarah chhap sakta hai. Value wahi hai; type tay karta hai ki wo kaise dikhe.
- C ka `printf` ye chunaav saaf dikhata hai: `%c` letter chhaapta hai aur `%d` code.

**Aam galtiyan.**

- Char ko `int` me cast karna, jo `B` ki jagah 66 chhaapta hai.
- Java me char me number jodna, jo bhi number chhaapta hai.
- `got` se pehle ya `grade` ke baad ka space chhootna.
- Variable ki jagah code me sample ka letter `B` likh dena.

**Related sawaal.** Agar `update-the-score` chhoot gaya ho to wapas jao. Phir `stall-menu-card` try karo, jo ek card par kai types ki values rakhta hai.

**Interview follow-up.** C++ me `char c = 'A'; c = c + 1;` ke baad c me kya hai? `'B'`, kyunki code 65 se 66 ho jaata hai. Strings module me milne wali letters ki bahut si chaalon ke peeche yahi idea hai.

> **Note:** Ise galti-diary me likho: "Number ki tarah chhapa char matlab kahin type badla." Ye chhota bug hai, par bhari screen par aasaani se chhoot jaata hai.

**Type tay karta hai ki value kaise dikhe: letter ko char me rakho, aur char ko khud chhapo.**
