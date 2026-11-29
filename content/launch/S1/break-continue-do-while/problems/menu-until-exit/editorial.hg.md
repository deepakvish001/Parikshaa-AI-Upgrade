## Samasya

**Ek canteen machine 0 aane tak menu choices padhti hai (0 se pehle zyada se zyada 10^5 choices, har ek −10^9 se 10^9 tak). Choice 1 chai hai 10 rupaye ki, 2 coffee hai 15 ki, aur 3 goli baje ki plate hai 20 ki. Koi bhi aur non-zero choice ignore hoti hai. Valid orders ki ginti aur total bill chhapo. `do-while` loop use karo: pehle padho, baad me test karo.**

```text
Input:  2 1 5 3 2 0
Output: 4 60
```

Ye chapter ka `do-while` wala problem hai. Menu wali machine ko rukna hai ya nahi, ye jaanne se pehle kam se kam ek choice padhni hi padti hai. "Pehle body, baad me test" wala yahi dhaancha `do-while` deta hai.

## Samasya samjho

**Input.** Poore numbers, spaces aur line breaks se alag. Aakhri number 0 hai, aur wahi akela 0 hai. Starter ne variables taiyaar rakhe hain, par numbers padhna aapka kaam hai.

- Kya sabse pehli choice hi 0 ho sakti hai? **Haan.** Tab kisi ne kuch order nahi kiya, aur jawab `0 0` hai.
- Kya choice negative ya bahut badi ho sakti hai, jaise -3 ya 10^9? **Haan.** Wo menu me nahi hai, to ignore hoti hai: na gini jaati hai, na charge hoti hai.
- Kya choices kai lines me bikhri ho sakti hain? **Haan.** Number dar number padho; line breaks se fark nahi padta.
- Kya bill bada ho sakta hai? 20 rupaye ke zyada se zyada 10^5 orders 2 × 10^6 hote hain, jo `int` me aa jaata hai.

**Output.** Ek line me 2 numbers: kitne valid orders the, phir rupaye me total bill.

> **Note:** 0 koi order nahi hai. Ye sirf machine ko rukne ko kehta hai. Ise na ginti me jodna hai, na bill me.

## Hal tak pahuncho

Loop ka har round wahi teen kaam karta hai: ek choice padho, uska price dhoondo, aur agar price 0 nahi hai to order gino aur price jodo. Loop us round ke baad rukta hai jisne 0 padha.

Dekho test kahan aata hai. Choice padhne se pehle hum "kya choice 0 hai?" test nahi kar sakte. Isliye test body ke end me aana chahiye. Yahi `do-while` loop hai:

```text
do {
    read choice
    handle choice
} while (choice != 0);
```

Dhyan do ki jo round 0 padhta hai, wo bhi "handle" wala hissa chalata hai. 0 ke liye price 0 hi rehta hai, to kuch gina nahi jaata. Isi liye hum pehle `price = 0` rakhte hain, aur sirf 1, 2 ya 3 par use badalte hain.

**Udaharan 1:** `2 1 5 3 2 0` → `4 60`

Kyun ye example? Ye pehla sample hai. Choice 5 menu me nahi hai, to ignore hoti hai. 4 orders ka kharcha 15 + 10 + 20 + 15 = 60 hai. 0 loop khatam karta hai aur order nahi hai.

**Udaharan 2:** `0` → `0 0`

Kyun ye example? Ye doosra sample hai, aur ye "kam se kam ek baar" wala niyam dikhata hai. `do-while` ki body ek baar chalti hai: 0 padhti hai, price 0 paati hai, aur phir test `choice != 0` false hota hai, to loop ruk jaata hai. Agar aap seedha `while` loop `choice = 0` se shuru karo, to kisi read se pehle hi test fail ho jaata hai, aur input kabhi padha hi nahi jaata.

**Udaharan 3:** `1 2 3 4 5 6 0` → `3 45`

Kyun ye example? Isme 3 valid choices ke saath 3 invalid choices hain. Jo program har non-zero choice ko snack maan kar charge kare, wo `6 105` chhapta hai. Price sirf 1, 2 aur 3 ka hai.

**Udaharan 4:** `1000000000 -1000000000 1 0` → `1 10`

Kyun ye example? Sabse badi aur sabse chhoti choice dono ignore hoti hain. Ye `int` me aa jaati hain, to padhte waqt overflow ki koi dikkat nahi. Sirf 1 ek order hai.

| Choices | Valid | Ignore | Output |
|---|---|---|---|
| 2 1 5 3 2 0 | 4 | 1 | 4 60 |
| 0 | 0 | 0 | 0 0 |
| 1 2 3 4 5 6 0 | 3 | 3 | 3 45 |
| 1000000000 -1000000000 1 0 | 1 | 2 | 1 10 |

**Observations.**

- Loop ki body input ke har number ke liye ek baar chalti hai, 0 ke liye bhi.
- Ignore hui choice kuch nahi badalti. Jaise wo button kabhi daba hi nahi.
- Hum choices ko store nahi karte. Har ek padhi jaati hai, sambhali jaati hai aur bhula di jaati hai.

### Brute force

Saare numbers ek list me padho, list ko pehle 0 par kaato, aur har choice ko ek chhoti price table me dekho.

```text
READ all the numbers into a list
keep only the part before the first 0
FOR each choice c in that part:
    IF c is 1, 2 or 3 THEN count it and add its price
PRINT count, bill
```

Ise aankh se check karna aasaan hai, aur isme `do-while` bilkul nahi hai. Par ye har choice memory me rakhta hai aur list maangta hai, jo course me aage aati hai.

### Optimal

```text
orders ← 0
bill ← 0
DO:
    READ choice
    price ← 0
    IF choice = 1 THEN price ← 10
    ELSE IF choice = 2 THEN price ← 15
    ELSE IF choice = 3 THEN price ← 20
    IF price > 0 THEN
        orders ← orders + 1
        bill ← bill + price
WHILE choice ≠ 0
PRINT orders, bill
```

> **Note:** Python me `do-while` nahi hota. `while True:` likho, body andar rakho, aur use `if choice == 0: break` se khatam karo. Ye aakhri line `do-while` ka test ulta karke hai: "jab tak choice 0 nahi, chalte raho" ban jaata hai "jab choice 0 ho, ruk jao".

**Ek galat mod: 0 ko ginna.** Kuch code galat choices ko `continue` se chhodta hai aur `if` chain ke baad `orders++` rakhta hai. Invalid choices chhoot jaati hain, par 0 neeche `orders++` tak gir jaata hai, to har jawab me 1 order zyada aata hai. Pehle sample par ye `5 60` chhapta hai.

**Ek aur galat mod: har choice ko charge karna.** Agar aakhri `else` price 20 deta hai, to 5 aur -3 bhi snack ki tarah bill hote hain. Menu me theek teen items hain; baaki har number ko bill ko haath nahi lagana chahiye.

## Code likho

Submit karne se pehle ye check karo:

- Kya read `do { ... }` body ki pehli line hai?
- Kya `do-while` `while (choice != 0);` par khatam hota hai, semicolon ke saath?
- Kya har round ki shuruaat me `price` 0 set hota hai?
- Kya sirf 1, 2 aur 3 ko price milta hai?
- Kya 0 `orders` se bahar rehta hai?
- Kya pehla sample `4 60` chhapta hai, aur akela `0` `0 0` chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:menu-dry-run]]

| Round | choice | price | orders | bill |
|---|---|---|---|---|
| 1 | 2 | 15 | 1 | 15 |
| 2 | 1 | 10 | 2 | 25 |
| 3 | 5 | 0 | 2 | 25 |
| 4 | 3 | 20 | 3 | 45 |
| 5 | 2 | 15 | 4 | 60 |
| 6 | 0 | 0 | 4 | 60 |

Round 6 me test `choice != 0` false hota hai, loop khatam hota hai, aur `4 60` chhapta hai.

**Time complexity (samay) kya hai?** O(n), jahan `n` choices ki ginti hai: har ek ek baar padhi aur sambhali jaati hai.

**Space complexity kya hai?** O(1): bas `choice`, `price`, `orders` aur `bill`.

> **Note:** `do-while` ke andar `continue` neeche wale test par jaata hai, upar wapas nahi. Isliye `continue` kisi round ka baaki hissa chhod de, tab bhi loop 0 par ruk jaata hai.

**Aam galtiyan.**

- 0 ko order gin lena.
- Invalid choices ko charge karna, ya unhe ginna.
- Shuru me `choice = 0` wala seedha `while` loop, jo kabhi chalta hi nahi.
- `while (choice != 0)` ke baad semicolon bhoolna, jo compile nahi hota.
- Har round `price` reset na karna, to ignore hui choice pichhla price le leti hai.

**Related problems.** `skip-negative-sum` bhi `continue` se anchaahi values chhodta hai, par use `n` pehle se pata hota hai. `pin-three-tries` sahi PIN ya teesri koshish tak dobara poochhne ke liye `do-while` use karta hai.

**Interview follow-up.** Agar machine ko sabse popular item bhi batana ho to? Teen counters rakho, ek chai ka, ek coffee ka aur ek goli baje ka, aur loop ke baad unhe compare karo. Socho ki do items barabar hon to kya chhapna hai.

**`do-while` se pehle padho aur baad me test karo (Python me end me `break` wala `while True`), price sirf 1, 2 aur 3 ko do, aur aakhri 0 ko kabhi mat gino.**
