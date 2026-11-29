## Samasya

**Highway ka ek milestone 3-digit number `n` dikhata hai, 100 se 999 tak. Uske 3 digits ka sum chhapo. Digits `/` aur `%` se nikalo, bina loop ke.**

```text
Input:  472
Output: 13
```

Aap apni aankhon se digits 4, 7 aur 2 dekh sakte ho. Par program digits nahi dekhta. Wo ek number dekhta hai, chaar sau bahattar. Hamara kaam hai us number ko sirf arithmetic se uske 3 digits me kaatna.

## Samasya samjho

**Input.** Ek poora number `n` jisme bilkul 3 digits hain. Starter ne ise pehle hi ek `int` me padh liya hai.

- Sabse chhota `n`? 100. Iske digits 1, 0 aur 0 hain, isliye sum 1 hai.
- Sabse bada `n`? 999. Iske digits 9, 9 aur 9 hain, isliye sum 27 hai.
- Kya koi digit 0 ho sakta hai? **Haan**, tens ya ones digit (jaise 905 ya 190). 0 digit kuch nahi jodta, par uski jagah phir bhi hai.

**Output.** Ek number, sum.

**Process.** 3 steps: har digit dhoondho, phir unhe jodo.

Socho hamare numbers kaise bante hain. 472 ka matlab hai 4 sau, 7 das aur 2 ekai: 472 = 4 × 100 + 7 × 10 + 2. Har digit ek "jagah" ki ginti hai: hundreds, tens, ones. To "digit dhoondho" ka matlab hai "kitne poore sau", "sau ke baad kitne poore das", aur "ones ki jagah me kya bacha". Ye division aur remainder wale sawaal hain.

> **Note:** Lesson ke 2 facts saara kaam karte hain. `n % 10` aakhri digit hai. `n / 10` wo number hai jisme se aakhri digit hata diya gaya. Is course ki har digit trick in 2 se bani hai.

## Hal tak pahuncho

Chalo kuch numbers try karte hain.

**Udaharan 1:** `472` → `13`

Kyun ye example? Ye pehla sample hai, 3 alag digits ke saath. `472 / 100` = 4 (4 poore sau). `472 % 10` = 2 (aakhri digit). Beech ke digit ke liye, `472 / 10` = 47, aur `47 % 10` = 7. Sum: 4 + 7 + 2 = 13.

**Udaharan 2:** `905` → `14`

Kyun ye example? Ye doosra sample hai. Tens digit 0 hai: `905 / 10` = 90, aur `90 % 10` = 0. Sum 9 + 0 + 5 = 14 hai. Ye dikhata hai ki beech me 0 koi dikkat nahi deta.

**Udaharan 3:** `100` → `1`

Kyun ye example? Ye sabse chhota input hai. Neeche ke dono digits 0 hain. `100 / 100` = 1, aur baaki 2 digits 0 nikalte hain.

**Udaharan 4:** `999` → `27`

Kyun ye example? Ye sabse bada input aur sabse bada sum hai. Galat formulas yahan bahut bade jawab dete hain, jaise 9 + 99 + 9 = 117, isliye ye achha test hai.

**Observations.**

- Hundreds digit `n / 100` hai. Kyunki `n` zyada se zyada 999 hai, ye 1 se 9 hai. Is par `% 10` ki zaroorat nahi.
- Ones digit `n % 10` hai, 0 se 9.
- Tens digit ko dono operators chahiye: `n / 10` use aakhri jagah par le aata hai, aur `% 10` sirf wahi jagah rakhta hai.
- Tens digit ka ek aur sahi tareeka `n % 100 / 10` hai: pehle aakhri 2 digits rakho (72), phir aakhri wala hatao (7). Dono same digit dete hain.

### Brute force

Number ko text ki tarah lo, jaise milestone ko akshar akshar padhte ho:

```text
text ← the input as a string
total ← 0
FOR each character ch in text:
    total ← total + (ch as a digit)
PRINT total
```

Ye alag idea hai: ye poore number par kabhi arithmetic nahi karta. Isme loop aur text handling chahiye, jo aap baad me dekhoge, par ye hamare formula ka achha, alag checker hai.

### Optimal

```text
READ n
hundreds ← n / 100
tens     ← (n / 10) % 10
ones     ← n % 10
PRINT hundreds + tens + ones
```

**Precedence check.** `n / 10 % 10` me brackets nahi hain. `/` aur `%` ek hi level par hain, isliye left se right chalte hain: pehle `n / 10`, phir `% 10`. Humein yahi order chahiye. Pseudocode ke brackets bas ise saaf banate hain.

**Ek galat mod.** "Tens digit `n / 10` hai." `472` ke liye ye 47 hai, 7 nahi. Division aakhri digit hatata hai, par left ke saare digits bhi rakhta hai. Sum ban jaata hai 4 + 47 + 2 = 53.

**Ek aur galat mod.** "Tens digit `n % 100` hai." `472` ke liye ye 72 hai, aakhri 2 digits. Isme ones digit abhi bhi andar hai. Sum ban jaata hai 4 + 72 + 2 = 78. 2 ko hataane ke liye `/ 10` chahiye.

> **Note:** Digit hamesha 0 se 9 hota hai. Agar aapka koi "digit" 47 ya 72 ho sakta hai, to formula galat hai. Testing ke time har digit ek baar chhapo, aur jodne se pehle unhe dekho.

## Code likho

Submit se pehle ye check karo:

- Hundreds `/ 100` se (Python `// 100`).
- Tens `/ 10` se **aur phir** `% 10` se.
- Ones `% 10` se.
- Sirf sum chhapo, digits nahi.
- JavaScript me har division ko `Math.floor` se kaato.

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `472` par dry-run karte hain.

[[visual:milestone-digits-dry-run]]

| Step | n | hundreds | tens | ones | total |
|---|---|---|---|---|---|
| read | 472 | – | – | – | – |
| hundreds | 472 | 4 | – | – | – |
| tens | 472 | 4 | 7 | – | – |
| ones | 472 | 4 | 7 | 2 | – |
| add | 472 | 4 | 7 | 2 | 13 |

Phir `13` chhapta hai. Number ko wapas bana kar digits check karo: 4 × 100 + 7 × 10 + 2 = 472. Agar wapas ban gaya, to digits sahi hain.

**Time complexity (samay) kya hai?** O(1). Kuch divisions aur remainders, phir ek addition.

**Space complexity kya hai?** O(1): 5 chhote `int` boxes.

**Dilchasp observations.**

- Digit sum kuch kaam ki baat batata hai: koi number 3 ka multiple tabhi hai jab uska digit sum 3 ka multiple ho. 472 ka sum 13 hai, isliye ye 3 ka multiple nahi. 471 ka sum 12 hai, aur 471 = 3 × 157.
- Yahi 3 lines digits se naye numbers banane bhi deti hain. `reverse-three-digit` inse 472 ko 274 banata hai.
- `n` khud kabhi nahi badalta. Hum use bas 3 baar alag alag tareeke se dekhte hain.

**Aam galtiyan.**

- Tens digit ki tarah `n / 10` (47 deta hai).
- Tens digit ki tarah `n % 100` (72 deta hai).
- Python `/` ka hundreds ke liye 4.72 dena.
- Sum ki jagah 3 digits chhapna.

> **Note:** Kisi bhi jagah ka digit lene ke liye, divide karke use end par lao, phir `% 10` lo. Kisi bade number ke hundreds digit ke liye ye `n / 100 % 10` hai. Yahan `n` 1000 se kam hai, isliye `n / 100` pehle se ek digit hai.

**Related problems.** `last-digit-and-rest` `n % 10` aur `n / 10` ko akele practice karwata hai. `reverse-three-digit` yahi 3 digits leta hai aur unhe ulte order me wapas rakhta hai.

**Interview follow-up.** Agar `n` me 9 digits tak ho sakte? 9 lines likhna chalega, par bhadda hai. Loop ke saath aap 2 steps dohraoge: sum me `n % 10` jodo, phir `n = n / 10` karo, jab tak `n` 0 na ho jaaye. Ye S1 me aage wala digit-loop chapter hai, aur ye bilkul yahan use hue 2 facts par bana hai.

**`% 10` aakhri digit rakhta hai, `/ 10` use hatata hai: dono milkar number ke kisi bhi digit tak pahunchte hain.**
