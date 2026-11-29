## Samasya

**Marks `m` (0 se 100), family income `y` (0 se 10^7) aur sports flag `s` (0 ya 1). Agar `(m >= 85 && y <= 250000) || (s == 1 && m >= 60)` true hai to `ELIGIBLE` chhapo, warna `NOT ELIGIBLE` chhapo.**

```text
Input:  91 180000 0
Output: ELIGIBLE
```

Pichhle problem me har check true hona zaroori tha. Yahan **pass hone ke 2 raaste** hain, aur har raaste ke apne 2 checks hain. Isliye hum ek condition me `&&` aur `||` milate hain. Jab aap inhe milate ho, sawaal hamesha ek hi hota hai: kaun se hisse saath hain? Brackets iska jawab dete hain.

## Samasya samjho

**Input.** Ek line me 3 poore numbers. Starter ne unhe pehle se `int` variables `m`, `y` aur `s` me padh liya hai.

- "Kam se kam 85" ka matlab kya hai? 85 ya zyada, yaani `m >= 85`. Bilkul 85 wala student ye hissa pass karta hai.
- "Zyada se zyada 250000" ka matlab kya hai? 250000 ya kam, yaani `y <= 250000`.
- Kya student dono raaston se pass ho sakta hai? **Haan.** Maan lo `95 100000 1`. Ye theek hai: `||` true hai jab kam se kam ek side true ho, aur tab bhi jab dono hon.
- Kya sports raaste ko income se fark padta hai? **Nahi.** 60 ya zyada marks wala state player pass hai, chahe income zyada ho.
- Kya `int` kaafi hai? **Haan.** Sabse badi value 10^7 hai.

**Output.** Ek line: `ELIGIBLE`, ya 2 shabd `NOT ELIGIBLE` ek space ke saath.

**Process.** Merit raasta check karo. Sports raasta check karo. Agar koi bhi true hai, student eligible hai.

> **Note:** Rule ke jodne wale shabd padho. Har raaste ke andar shabd "aur" hai, yaani `&&`. 2 raaston ke beech shabd "ya to ... ya" hai, yaani `||`. Har raasta ek group hai, aur group ko apne brackets milte hain.

## Hal tak pahuncho

Chalo kuch forms haath se check karte hain.

**Udaharan 1:** `91 180000 0` → `ELIGIBLE`

Kyun ye example? Ye pehla sample hai. 91 >= 85 true hai aur 180000 <= 250000 true hai, isliye merit raasta true hai. `||` pehle hi true hai, isliye sports raasta matter nahi karta. Short-circuit ki wajah se wo check bhi nahi hota.

**Udaharan 2:** `88 300000 0` → `NOT ELIGIBLE`

Kyun ye example? Ye doosra sample hai. Marks achhe hain, par 300000 limit se upar hai, isliye merit raasta false hai. Flag 0 hai, isliye sports raasta bhi false hai. `||` ki dono sides false hain.

**Udaharan 3:** `70 500000 1` → `ELIGIBLE`

Kyun ye example? Yahan sirf sports raasta chalta hai. 70, 85 se kam hai, aur income zyada hai, isliye merit false hai. Par `s == 1` true hai aur 70 >= 60 true hai. Yahi input galat jagah ke brackets ko pakadta hai.

**Udaharan 4:** `85 250000 0` → `ELIGIBLE`

Kyun ye example? Dono numbers bilkul apni limit par hain. "Kam se kam 85" me 85 shaamil hai, aur "zyada se zyada 250000" me 250000 shaamil hai. `>=` ki jagah `>` wala program yahan `NOT ELIGIBLE` chhapta hai.

**Observations.**

- Rule me 2 groups hain jo `||` se jude hain. Har group me 2 checks hain jo `&&` se jude hain.
- Marks dono groups me aate hain, alag limits ke saath: merit ke liye 85, sports ke liye 60.
- Har limit apna number shaamil karti hai, isliye hum `>=` aur `<=` use karte hain.

### Brute force

Aap ise bina `&&` ya `||` ke bhi solve kar sakte ho, pichhle chapter ke nested `if` se:

```text
READ m, y, s
merit ← false
IF m >= 85:
    IF y <= 250000:
        merit ← true
sports ← false
IF s == 1:
    IF m >= 60:
        sports ← true
answer ← "NOT ELIGIBLE"
IF merit: answer ← "ELIGIBLE"
IF sports: answer ← "ELIGIBLE"
PRINT answer
```

Nested `if` ek "aur" hai: andar wala check tabhi chalta hai jab bahar wala true ho. Ek hi jawab set karne wale 2 alag `if` "ya" ki tarah kaam karte hain. Ye chalta hai, par ek sentence kehne me 12 lines lagti hain.

### Optimal

Har raaste ko ek group ki tarah likho, aur groups ko jodo:

```text
READ m, y, s
merit  ← (m >= 85) AND (y <= 250000)
sports ← (s == 1) AND (m >= 60)
IF merit OR sports:
    PRINT "ELIGIBLE"
ELSE:
    PRINT "NOT ELIGIBLE"
```

C++ ya Java ki ek line me ye `if ((m >= 85 && y <= 250000) || (s == 1 && m >= 60))` hai. Pehle sample par merit true hai, isliye hum `ELIGIBLE` chhapte hain. Doosre par dono false hain, isliye hum `NOT ELIGIBLE` chhapte hain.

> **Note:** `&&` `||` se pehle chalta hai, isliye andar ke brackets ke bina bhi line chal jaati hai. Phir bhi unhe likho. Unka koi kharcha nahi, aur wo padhne wale ko, aur ek hafte baad aapko, bilkul dikhate hain ki aapka matlab kya tha.

**Ek galat mod: galat jagah brackets.** Koi rule jaldi me padhkar likhta hai:

```text
m >= 85 && (y <= 250000 || s == 1) && m >= 60
```

Ab bracket income ko sports flag ke saath group karta hai. Poori line ko pehle `m >= 85` chahiye, isliye 70 marks wala sports student fail ho jaata hai. `70 500000 1` ke liye ye `NOT ELIGIBLE` chhapta hai. Dono samples phir bhi pass hote hain, kyunki koi bhi sports raasta use nahi karta. Brackets sirf code ko saaf nahi dikhate. Wo uska matlab badal dete hain.

**Ek aur galat mod: "kam se kam" ke liye `>`.** `m > 85` khud 85 ko chhod deta hai. Form `85 100000 0` `NOT ELIGIBLE` aata hai. 60 par yahi chook `60 400000 1` ko reject karti hai.

**Ek chhota galat mod.** `(m >= 85 && y <= 250000) || s == 1`. Sports raaste ka marks check kho gaya, isliye 40 marks wale state player ko scholarship mil jaati hai.

## Code likho

Submit se pehle ye check karo:

- Kya har raasta apne brackets ke andar hai?
- Kya ek raaste ke 2 checks `&&` se, aur 2 raaste `||` se jude hain?
- Kya har limit `>=` ya `<=` hai, kyunki har ek apna number shaamil karti hai?
- Kya sports raasta `m >= 60` check karta hai?
- Kya aap `NOT ELIGIBLE` bilkul ek space ke saath chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `91 180000 0` par dry-run karte hain.

[[visual:scholarship-dry-run]]

| Step | m | y | s | merit | sports |
|---|---|---|---|---|---|
| read | 91 | 180000 | 0 | – | – |
| merit | 91 | 180000 | 0 | true | – |
| sports | 91 | 180000 | 0 | true | false |

Phir `merit || sports` true hai, aur `ELIGIBLE` chhapta hai.

**Time complexity (samay) kya hai?** O(1). Zyada se zyada 4 comparisons. Brute force bhi O(1) hai.

**Space complexity kya hai?** O(1): 3 numbers aur 2 flags.

**Dilchasp observations.**

- 2 hisson ko `merit` aur `sports` naam dene se aakhri `if` khud rule jaisa padhta hai.
- Agar trust teesra raasta jode, to aap ek aur `|| (...)` group jodte ho. Aur kuch nahi badalta.
- Short-circuit ka matlab merit student ka sports hissa kabhi check nahi hota. Yahan ye theek hai, kyunki checks koi side effect nahi karte.

**Aam galtiyan.**

- Aise brackets jo galat checks ko group karein, jaise `m >= 85 && (y <= 250000 || s == 1)`.
- Jahan rule "kam se kam" ya "zyada se zyada" kehta hai wahan `>` ya `<`.
- Kisi raaste ke andar ek check bhool jaana, jaise sports ke liye 60 marks.
- `NOTELIGIBLE` ya `Not Eligible` chhapna.

> **Note:** Groups ke "ya" ke liye har group ko akele test karo: ek input jahan sirf merit true ho, ek jahan sirf sports true ho, ek jahan dono hon, aur ek jahan koi nahi. Phir har limit ko uske bilkul number par test karo.

**Related problems.** `triangle-valid-sides` ko ek lambe `&&` ke saath apne saare checks chahiye. `outside-range-not` poore group ko `!` se palat deta hai.

**Interview follow-up.** Trust chhapna chahta hai ki student ne kaunsa raasta use kiya: `MERIT`, `SPORTS` ya `BOTH`. Aapke paas 2 flags pehle se hain. `merit` aur `sports` par nested `if` se aap sahi shabd chhap sakte ho. Agle chapter ki `else if` chain ise chhota bana deti hai.

**Har raaste ke liye ek bracket, andar `&&`, beech me `||`.**
