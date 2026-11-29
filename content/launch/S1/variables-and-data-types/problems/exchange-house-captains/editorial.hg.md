## Samasya

**Sunrise Public School me ek Red house hai aur ek Blue house. Sports week ke liye 2 captain apne house badalte hain. Naam pehle se `red` aur `blue` me padhe hue hain. Ek teesre variable `temp` se 2 variables swap karo, phir naya board 2 line me chhapo.**

```text
Input:   Ishaan
         Meher
Output:  Red: Meher
         Blue: Ishaan
```

Meher pehle Blue captain thi, isliye ab wo `Red: ` ke baad dikhti hai. Ishaan ulti taraf jaata hai.

## Samasya samjho

Ye sawaal ek chhoti par bahut zaroori skill ke baare me hai: 2 box ki values aapas me badalna, bina kisi ko khoye. Ye skill tum baar-baar use karoge, sorting me, reverse karne me, aur bahut se interview sawaalon me.

> **Note:** Variable ek naam wala box hai jo ek time par ek hi value rakhta hai. Jab tum nayi value daalte ho, purani value hamesha ke liye chali jaati hai. Is sawaal ka har idea isi ek baat se aata hai.

**Input.** 2 line. Line 1 Red captain hai, line 2 Blue captain. Starter ne inhe pehle hi `red` aur `blue` me padh liya hai.

- Kya naam 1 letter ka ho sakta hai, jaise `A`? **Haan.** Naam me 1 se 15 letters hote hain.
- Kya usme space ya digit ho sakte hain? **Nahi.** Sirf English letters.
- Kya 2 naam same ho sakte hain? **Haan.** Tab swap ke baad board waisa hi dikhta hai, aur ye theek hai.
- Kya case rakhna hai, jaise `RAVI` ya `ravi`? **Haan.** Har naam bilkul waisa hi chhapo jaisa type hua.

**Output.** 2 line, hamesha isi order me:

1. `Red: ` (shabd, colon, ek space), phir swap ke baad `red` ki value.
2. `Blue: ` (shabd, colon, ek space), phir swap ke baad `blue` ki value.

Label apni jagah se nahi hilte. Sirf naam jagah badalte hain.

**Process.** `red` aur `blue` ki values swap karo. Phir chhapo.

```text
READ red, blue            (already done by the starter)
SWAP red and blue
PRINT "Red: " + red
PRINT "Blue: " + blue
```

Asli sawaal bas itna hai ki swap wali line kaise likhein.

## Hal tak pahuncho

Chalo kuch inputs par jawab haath se nikaalte hain.

**Udaharan 1:** `Ishaan`, `Meher` → `Red: Meher`, `Blue: Ishaan`

Kyun ye example? Ye sample hai. Ye aam case dikhata hai: 2 alag naam, aur har naam doosri line me chala jaata hai.

**Udaharan 2:** `Riya`, `Riya` → `Red: Riya`, `Blue: Riya`

Kyun ye example? Dono naam same hain. Swap ke baad output nahi badalta. Galat swap bhi is input par sahi dikh sakta hai, isliye aisa ek test kuch saabit nahi karta.

**Udaharan 3:** `Zoya`, `Abhimanyu` → `Red: Abhimanyu`, `Blue: Zoya`

Kyun ye example? Naamon ki lambai alag hai (4 aur 9 letters). C me har char array sabse lambe naam, yaani 15 letters, aur end marker ke liye kaafi bada hona chahiye.

**Udaharan 4:** `RAVI`, `ravi` → `Red: ravi`, `Blue: RAVI`

Kyun ye example? Ye case ka niyam jaanchta hai. `RAVI` aur `ravi` alag strings hain, aur har ek ko apna case rakhna hai.

**Observations.**

- Swap ke baad naya `red` purana `blue` hai, aur naya `blue` purana `red` hai.
- Hume dono purani values ek saath chahiye. Par jaise hi hum ek box badalte hain, uski purani value chali jaati hai.
- Isliye kisi box ko overwrite karne se pehle, uski purani value ki copy kahin aur rakhni padegi.

### Brute force

Sabse seedha tareeka hai 2 alag box ki tarah sochna band karo. Naam board ke order me ek list me rakho: position 0 Red hai, position 1 Blue. Phir ek doosri list banao jisme naam ulte hain, aur doosri list se chhapo.

```text
board ← [red, blue]
new_board ← [board[1], board[0]]
PRINT "Red: " + new_board[0]
PRINT "Blue: " + new_board[1]
```

Ye sahi hai, aur isme koi naam nahi khota, kyunki purani list kabhi nahi badalti. Par ye sirf 2 naam hilane ke liye poori nayi list banata hai. Ye asli skill ko chhupa bhi deta hai. Zyaadatar programs me tumhare paas 2 variables hote hain, list nahi, aur unhi 2 variables me nayi values chahiye hoti hain.

### Optimal

Ek teesra box, `temp`, safe jagah ki tarah use karo. Socho 2 glass hain, ek me chai aur ek me lassi. Unhe aapas me badalne ke liye ek khaali teesra glass chahiye.

```text
temp ← red        (temp keeps the Red name)
red ← blue        (red now has the Blue name)
blue ← temp       (blue gets the Red name back from temp)
```

Har kadam safe hai. Kadam 2 me jab hum `red` overwrite karte hain, uski purani value pehle se `temp` me hai. Kadam 3 me jab hum `blue` overwrite karte hain, uski purani value pehle se `red` me hai.

**Ek galat raasta.** Zyaadatar beginners pehle sirf 2 line try karte hain:

```text
red ← blue
blue ← red
```

Ise sample par follow karo. Line 1 ke baad `red` me `Meher` hai, aur `Ishaan` chala gaya. Line 2 `red` ko `blue` me copy karti hai, to `blue` me bhi `Meher` hai. Board par `Meher` do baar dikhti hai. **Seekh: doosri line us box ko padhti hai jise pehli line pehle hi badal chuki hai.**

**Ek aur galat raasta.** Kuch learners dekhte hain ki `"Red: " + blue` aur `"Blue: " + red` chhapne se bina swap ke bhi sahi output aata hai. Judge ise maan lega. Par ye wo skill chhod deta hai jo ye sawaal sikhata hai. Agle sawaalon me swap hui values baad me phir use hoti hain, isliye variables ko khud badalna zaroori hai.

> **Note:** 3 swap lines ka order zaroori hai. Agar tum `temp = red` se pehle `red = blue` likh doge, to copy bahut der se banegi aur galat naam rakhegi.

## Code likho

Submit se pehle ye check karo:

- Kya maine `red` badalne se **pehle** `red` ko `temp` me copy kiya?
- Kya `temp` ka type naamon jaisa hai? (C++ aur Java me string, C me 32 ka char array.)
- Kya line 1 `Red: ` se aur line 2 `Blue: ` se shuru hoti hai, colon ke baad ek space ke saath?
- Kya maine swap ke baad `red` aur `blue` chhape, aur kuch nahi?

C me string ek char array hai, isliye use `=` se copy nahi kar sakte. 3 kadamon me se har ek ke liye `string.h` se `strcpy(temp, red)` jaisa use karo.

[[code-tabs]]

> **Note:** Python me tum aksar `red, blue = blue, red` dekhoge. Ye chalta hai kyunki Python kuch bhi badalne se pehle right side bana leta hai. C++ aur Java me aisi line nahi hai, isliye pehle temp wala tareeka seekho; ye har language me chalta hai.

## Jaancho aur seekho

Chalo sample `Ishaan`, `Meher` par code ka dry run karte hain.

[[visual:captain-swap-dry-run]]

| Kadam | red | blue | temp |
|---|---|---|---|
| read | `Ishaan` | `Meher` | – |
| temp = red | `Ishaan` | `Meher` | `Ishaan` |
| red = blue | `Meher` | `Meher` | `Ishaan` |
| blue = temp | `Meher` | `Ishaan` | `Ishaan` |

Teesri row dekho. Ek pal ke liye `red` aur `blue` dono me `Meher` hai. Ye theek hai, kyunki `Ishaan` `temp` me safe hai. Bina `temp` ke, yahi wo row hai jahan naam kho jaata hai.

**Time complexity (samay) kya hai?** O(L), jahan L sabse lambe naam ki lambai hai (zyada se zyada 15). L letters ka naam copy karne aur chhapne me lagbhag L kadam lagte hain. Swap khud 3 assignments hai, ek fixed kaam.

**Space complexity kya hai?** Ek extra box `temp` ke liye O(L).

**Dilchasp observations.**

- Swap me hamesha 3 assignments aur 1 extra box lagta hai. Ye pattern type par nahi tikta: `int`, `char` aur `string` sab ke liye same hai.
- Swap ke baad bhi `temp` me purani value rehti hai. Use koi dobara nahi padhta, isliye koi nuksaan nahi.
- 2 baar swap karo to board wapas shuruaat jaisa ho jaata hai.

**Aam galtiyan.**

- 2 line se bina `temp` ke swap, jisse ek naam do baar dikhta hai.
- 3 lines galat order me likhna.
- Swap bhool kar purana board chhap dena.
- Colon ke baad space bhool jaana, jaise `Red:Meher`.

**Related sawaal.** `rotate-three-seats` se milaao, jahan 3 box ek temp se ek-ek jagah khiskte hain. Phir `big-two-readings` try karo, jahan 2 values aise numbers hain jo `int` me nahi samaate.

**Interview follow-up.** Kya 2 whole numbers bina teesre variable ke swap ho sakte hain? Haan, `a = a + b`, `b = a - b`, `a = a - b` se. Par bade numbers par ye overflow kar sakta hai, aur strings par chalta hi nahi. Asli code me temp wala swap zyada saaf hai aur hamesha safe hai.

**Swap safe copy ke saath 3 kadam hai: pehle purani value rakho, phir overwrite karo.**
