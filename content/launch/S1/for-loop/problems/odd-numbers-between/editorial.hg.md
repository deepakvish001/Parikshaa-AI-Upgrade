## Samasya

**2 poore numbers `a` aur `b` diye hain (1 ≤ a ≤ b ≤ 10^5). `a` se `b` tak, dono shaamil, har odd number chhote se bade ke order me, ek line me single spaces ke saath chhapo. Agar ek bhi na ho, to ek khaali line chhapo.**

```text
Input:  4 11
Output: 5 7 9 11
```

Ye problem `for` line ka teesra hissa sikhata hai: step. 2 ka step har doosre number par jaata hai. Ye har number check karne se do guna tez hai, par sirf tab jab loop sahi number se shuru ho.

## Samasya samjho

**Input.** Ek line me `a` aur `b`. Starter ne dono pehle hi padh liye hain.

- Kya `a` even ho sakta hai? **Haan.** Tab `a` khud nahi chhapta, aur pehla odd number `a + 1` hai.
- Kya `b` odd ho sakta hai? **Haan.** Tab `b` chhapta hai, kyunki range me `b` shaamil hai.
- Kya `a` aur `b` barabar ho sakte hain? **Haan.** Agar wo number odd hai, to bas wahi chhapo. Agar even hai, to koi odd number nahi hai, aur line khaali hai.
- Line kitni lambi ho sakti hai? 1 se 100000 tak 50000 odd numbers hain. Ye theek hai, par unhe ek saath chhapo, Java me har number ke liye dheema print nahi.

**Output.** Ek line. Numbers chhote se bade jaate hain, aur 2 numbers ke beech bilkul ek space hai.

**Process.** Pehla odd number dhoondo jo kam se kam `a` ho. Phir jab tak number `b` se zyada na ho, 2 jodte raho.

> **Note:** Odd number 2 se bhaag dene par 1 bachata hai. To `a % 2 == 1` batata hai ki `a` odd hai ya nahi. Agar hai, to start `a` hai; agar nahi, to start `a + 1` hai.

## Hal tak pahuncho

Chalo kuch ranges haath se try karte hain.

**Udaharan 1:** `4 11` → `5 7 9 11`

Kyun ye example? Ye pehla sample hai, aur dono kinaare mushkil hain. `a = 4` even hai, isliye 4 se shuru nahi karna. Hum 5 se shuru karte hain. `b = 11` odd hai, isliye 11 line par hona chahiye. Jo loop `a` se shuru hota hai wo `4 6 8 10` chhaapta hai, saare even. `i < b` wala loop `5 7 9` chhaapta hai aur 11 kho deta hai.

**Udaharan 2:** `13 20` → `13 15 17 19`

Kyun ye example? Ye doosra sample hai, aur kinaare ulte hain. `a = 13` pehle se odd hai, isliye line par pehla number wahi hai. `b = 20` even hai, isliye aakhri odd number 19 hai. Jo code hamesha `a + 1` se shuru karta hai wo `15 17 19` chhapega aur 13 chhod dega.

**Udaharan 3:** `10 10` → ek khaali line

Kyun ye example? Range me sirf number 10 hai, jo even hai. To chhapne ko kuch nahi hai. Start 11 hai, jo pehle hi `b` se aage hai, aur loop 0 rounds chalta hai. Hum phir bhi line ending chhaapte hain, isliye output ek khaali line hai.

**Udaharan 4:** `7 7` → `7`

Kyun ye example? Ek odd number ki range. Start 7 hai, check `7 <= 7` true hai, isliye 7 chhapta hai. Phir `i` 9 ban jaata hai, check fail hota hai, aur loop khatam. Ye sabse chhoti range hai jo kuch chhaapti hai.

**Observations.**

- Ek baar odd number par khade ho gaye, to 2 jodne se hamesha agla odd number milta hai. To start ke baad koi `if` nahi chahiye.
- Rounds ki ginti lagbhag (b − a) / 2 hai. Har number par chalne wala loop jiske andar `if` ho, do guna rounds chalta hai.
- Asli faisla sirf start ka hai: `a` ya `a + 1`. Ternary baithta hai: `start = (a % 2 == 1) ? a : a + 1`.

### Brute force

`a` se `b` tak har number par chalo aur jo odd hain unhe rakho.

```text
line ← empty
FOR i FROM a TO b:
    IF i % 2 == 1 THEN add i to line
PRINT line
```

Ye sahi aur aasaan hai. Isme koi mushkil start hai hi nahi, isliye ye achha check hai. Iski keemat `b − a + 1` rounds hai, zyada se zyada 10^5, isliye ye yahan bhi kaafi tez hai. Par ye har even number par bekaar jaata hai.

### Optimal

Start ek baar tay karo, phir 2 ki chhalaang lagao.

```text
READ a, b
start ← a IF a is odd ELSE a + 1
FOR i FROM start, while i ≤ b, i ← i + 2:
    print a space if i is not the first number
    print i
PRINT end of line
```

Space pehle number ko chhod kar har number se **pehle** aata hai, isliye line ki shuruaat me kabhi space nahi hota. Hum jaante hain ki number pehla hai jab `i` abhi bhi `start` ke barabar ho.

**Ek galat mod: `a` se shuru karna.** `for (i = a; i <= b; i += 2)` natural lagta hai. `13 20` ke liye ye chal bhi jaata hai. Par `4 11` ke liye ye `4 6 8 10` chhaapta hai: 2 ka step start ki parity bana kar rakhta hai, isliye even start sirf even numbers deta hai.

**Ek aur galat mod: `i < b`.** Jab bhi `b` odd ho, ye `b` kho deta hai. `4 11` ke liye line 9 par ruk jaati hai.

**Teesra galat mod: hamesha `a + 1`.** "`a` ke baad agla odd number" sirf even `a` ke liye sahi hai. `13 20` ke liye ye 13 gira deta hai.

> **Note:** 2 ke step ke saath, loop jis bhi number par jaata hai uski parity start jaisi hoti hai. To akela start hi tay karta hai ki tum odd chhapoge ya even.

## Code likho

Submit karne se pehle ye check karo:

- Kya start `a` hai jab `a` odd ho, aur `a + 1` jab `a` even ho?
- Kya loop `i <= b` aur `i += 2` use karta hai?
- Kya 2 numbers ke beech bilkul ek space hai, aur shuruaat me koi nahi?
- Kya tum hamesha line ending chhaapte ho, tab bhi jab koi number na chhape?
- Java me kya tum line ko `StringBuilder` me banate ho aur ek baar chhaapte ho?
- Kya `4 11` par `5 7 9 11`, aur `10 10` par khaali line chhapti hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `4 11`, par code ka dry run karte hain.

[[visual:odd-numbers-dry-run]]

| Step | i | i <= 11? | ab tak ki line |
|---|---|---|---|
| add | 5 | haan | 5 |
| add | 7 | haan | 5 7 |
| add | 9 | haan | 5 7 9 |
| add | 11 | haan | 5 7 9 11 |
| end | 13 | nahi | 5 7 9 11 |

Jab `i` 13 banta hai, check fail hota hai, aur line `5 7 9 11` poori ho jaati hai.

**Time complexity (samay) kya hai?** O(b − a): step ke saath lagbhag (b − a) / 2 rounds, aur brute force ke liye b − a + 1 rounds.

**Space complexity kya hai?** O(1) agar tum chalte chalte chhaapo. Agar poori line pehle banao, jaise Java ya Python me, to text ke liye O(b − a).

**Dilchasp observations.**

- Range me odd numbers ki ginti bina loop ke bhi nikal sakti hai, par unhe list karne ka sabse saaf tareeka 2 ka step hi hai.
- Wahi loop `start ← a IF a is even ELSE a + 1` ke saath even numbers list karta hai. Sirf start badalta hai.

**Aam galtiyan.**

- `a` even ho tab bhi `a` se shuru karna.
- `i < b`, jo odd `b` gira deta hai.
- Hamesha `a + 1` se shuru karna, jo odd `a` gira deta hai.
- Pehle number se pehle space, ya numbers ke beech comma.
- Jab range me koi odd number na ho tab line ending bhool jaana.

> **Note:** Dono kinaaron par dono parity test karo: `a` even aur odd, `b` even aur odd. Ye sirf 4 cases hain, aur saath milkar is problem ke har start aur stop bug ko pakadte hain.

**Related problems.** `sum-of-squares-for` 1 se `n` tak loop chala kar 64-bit total rakhta hai. `average-of-marks` values padhne aur jodne ke liye `n` baar loop chalata hai.

**Interview follow-up.** `a` se `b` tak kitne odd numbers hain, bina loop ke? Ye poore number ke division ke saath (b + 1) / 2 − a / 2 hai. `4 11` ke liye ye 6 − 2 = 4 hai, jo `5 7 9 11` se milta hai. Pehle ginna apne loop ko check karne ka bhi achha tareeka hai.

**Sahi start chuno (odd ho to `a`, warna `a + 1`), jab tak `i <= b` ho 2 ka step lo, aur numbers ke beech single space chhapo.**
