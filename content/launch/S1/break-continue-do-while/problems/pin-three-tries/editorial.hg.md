## Samasya

**Mehak ka phone 4-digit PIN `p` se khulta hai. Use zyada se zyada 3 tries milti hain. Agar try number `k` sahi hai to `OPEN k` chhapo, aur agar teeno 3 tries galat hain to `BLOCKED`. `do-while` loop use karo, kyunki lock kam se kam ek baar zaroor poochta hai.**

```text
Input:  4821
        4812
        4821
Output: OPEN 2
```

Ye `do-while` loop ki classic shape hai. Body (ek try padhna) ko ek baar chalna hi padta hai, tabhi check karne ke liye kuch hota hai.

## Samasya samjho

**Input.** Line 1 me sahi PIN `p` hai. Phir 1 se 3 lines aati hain, har ek me ek try. Input sahi try ke turant baad, ya 3rd try ke baad ruk jaata hai. Isliye aapka code kabhi aisi try na padhe jo hai hi nahi.

- Kya pehli try sahi ho sakti hai? **Haan.** Tab jawab `OPEN 1` hai, aur input me sirf 2 lines hain.
- Kya wahi galat PIN do baar type ho sakta hai? **Haan.** Har baar ek try khatam hoti hai.
- Kya 3rd try sahi ho sakti hai? **Haan.** Tab jawab `OPEN 3` hai, `BLOCKED` nahi.
- Kya kabhi 4th try hoti hai? **Nahi.** 3 galat tries ke baad lock block ho jaata hai, aur input khatam.

**Output.** Ek line: `OPEN`, ek space aur try number, ya shabd `BLOCKED`. Capital letters use karo.

> **Note:** Loop 2 alag wajahon se rukta hai: try sahi thi, ya teeno 3 tries khatam ho gayi. Loop ke baad pata karna padta hai ki kya hua. Aakhri try dekho, ginti nahi.

## Hal tak pahuncho

Yahan `do-while` kyun? Pehli try se pehle compare karne ke liye kuch hai hi nahi. Seedhe `while (a != p && tries < 3)` me aapko `a` ko ek nakli shuru wali value deni padti, sirf pehli baar loop me ghusne ke liye. `do-while` loop ye jugaad hata deta hai: body pehle chalti hai, aur check uske baad aata hai. Har round `tries` me 1 jodta hai aur ek try padhta hai. Loop tabhi aage chalta hai jab try galat ho **aur** kuch tries bachi hon.

**Udaharan 1:** PIN `4821`, tries `4812 4821` → `OPEN 2`

Kyun ye example? Ye pehla sample hai. Try 1 me 2 digits ulat gaye hain: paas dikhti hai, par galat hai, aur 1 try 3 se kam hai, to loop aage chalta hai. Try 2 sahi hai, to check fail hota hai aur loop ruk jaata hai. Input me 3rd try nahi hai, aur code use maangta bhi nahi.

**Udaharan 2:** PIN `7305`, tries `7350 3705 7035` → `BLOCKED`

Kyun ye example? Ye doosra sample hai. Teeno 3 tries galat hain. Try 3 ke baad `tries < 3` wala hissa false hai, to loop ruk jaata hai. Aakhri try PIN nahi hai, to hum `BLOCKED` chhaapte hain.

**Udaharan 3:** PIN `7777`, try `7777` → `OPEN 1`

Kyun ye example? Ye sabse chhota input hai: sirf 2 lines. Body ek baar chalti hai aur check turant fail hota hai. Jo loop check se pehle doosri try padh le, wo input ke end ke paar padhega.

**Udaharan 4:** PIN `2580`, tries `8520 2508 2580` → `OPEN 3`

Kyun ye example? Yahan rukne ki dono wajahen ek saath sach hain: try sahi hai **aur** `tries` 3 hai. Sahi jawab `OPEN 3` hai. Jo code `tries == 3` se faisla kare, wo yahan `BLOCKED` chhaapta hai.

| PIN | Tries | Kaunsi try sahi | Rounds | Output |
|---|---|---|---|---|
| 4821 | 4812 4821 | 2 | 2 | OPEN 2 |
| 7305 | 7350 3705 7035 | koi nahi | 3 | BLOCKED |
| 7777 | 7777 | 1 | 1 | OPEN 1 |
| 2580 | 8520 2508 2580 | 3 | 3 | OPEN 3 |

**Observations.**

- Body kam se kam 1 baar aur zyada se zyada 3 baar chalti hai.
- Loop tabhi aage chalta hai jab dono hisse sach hon: try galat hai, aur tries bachi hain. Jaise hi koi ek hissa false hua, loop ruk jaata hai.
- Loop ke baad `a == p` success ka saaf test hai, kyunki jo aakhri try padhi gayi, usi ne loop khatam kiya.

### Brute force

Koi loop mat use karo. Teeno 3 tries haath se likho, har ek ke liye ek `if` block: try 1 padho, aur sahi ho to `OPEN 1` chhapo. Warna try 2 padho, aur aise hi aage.

```text
READ p
READ a
IF a = p THEN PRINT "OPEN 1"
ELSE
    READ a
    IF a = p THEN PRINT "OPEN 2"
    ELSE
        READ a
        IF a = p THEN PRINT "OPEN 3"
        ELSE PRINT "BLOCKED"
```

Ye rules ko shabd dar shabd follow karta hai, aur sahi hai. Par ye badhta nahi: 10 tries wale lock ke liye 10 copy kiye blocks chahiye, aur kisi ek block ki typo dikhna mushkil hai.

### Optimal

```text
READ p
tries ← 0
DO:
    tries ← tries + 1
    READ a
WHILE a ≠ p AND tries < 3
IF a = p THEN PRINT "OPEN", tries
ELSE PRINT "BLOCKED"
```

> **Note:** Python me `do-while` nahi hai. `while True:` likho, body pehle rakho, aur body ko `if a == p or tries == 3: break` se khatam karo. End wala wo `break` neeche wale check ka kaam karta hai. Uska test C++ wale ka ulta hai: C++ batata hai kab aage chalna hai, aur Python batata hai kab rukna hai.

**Ek galat mod: 4 tries dena.** `tries < 4` (ya Python me `tries == 4`) ke saath code 3 galat tries ke baad ek 4th try padhta hai. Wo line input me hai hi nahi. Python me `data[4]` exist nahi karta, aur program Runtime Error ke saath crash hota hai. C++ me fail hua read bug ko chhupa bhi sakta hai, jo aur bura hai.

**Ek aur galat mod: ginti se faisla.** `if (tries == 3) print BLOCKED` natural lagta hai, par jab 3rd try sahi ho tab bhi `tries` 3 hi hai. Udaharan 4 ise tod deta hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `tries` 0 se shuru hota hai, aur har round me 1 badhta hai?
- Kya check `a != p && tries < 3` hai, `&&` ke saath, `||` nahi?
- Kya `do-while` ke end me `while (...)` ke baad semicolon hai?
- Loop ke baad kya aap `a == p` test karte ho, `tries == 3` nahi?
- Kya `OPEN` aur number ke beech space hai?
- Kya 2 samples `OPEN 2` aur `BLOCKED` chhaapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:pin-dry-run]]

| tries | a | a == p? | tries < 3? | Aage? |
|---|---|---|---|---|
| 1 | 4812 | nahi | haan | haan |
| 2 | 4821 | haan | haan | nahi |

Loop `a == p` ke saath khatam hota hai, to hum `OPEN 2` chhaapte hain.

**Time complexity (samay) kya hai?** O(1): PIN kuch bhi ho, loop zyada se zyada 3 rounds chalta hai. Copy kiye blocks wala brute force bhi zyada se zyada 3 checks karta hai.

**Space complexity kya hai?** O(1): bas `p`, `a` aur `tries`.

**Dilchasp observations.**

- Number 3 loop ke check me aata hai. Agar aap ise `maxTries` jaise variable me rakho, to 5 tries wale lock ke liye sirf ek jagah badlav karna padega.
- Ye un gini chuni jagahon me se hai jahan `do-while` natural loop hai. Baaki jagah shak ho to `while` aur `for` hi aam choice hain.

**Aam galtiyan.**

- 4 tries dena, to code input ke end ke paar padhta hai.
- 3rd try sahi hone par bhi `BLOCKED` chhaapna.
- Sirf galat tries ginna, to sahi 2nd try par `OPEN 1` chhapta hai.
- Check me `||` likhna, to sahi try ke baad bhi loop chalta rehta hai.
- `while (...)` ke baad semicolon bhoolna, jo compile nahi hota.

> **Note:** Kisi bhi "zyada se zyada k tries" wale loop ke liye 3 cases test karo: pehli try par sahi, aakhri try par sahi, aur kabhi sahi nahi. Aakhri 2 me hi bugs chhupte hain.

**Related problems.** `skip-multiples-of-three` ek round chhodne ke liye `continue` use karta hai. `add-until-limit` loop ko `break` se tab rokta hai jab agli value limit paar kar de, jo is "success par ya tries khatam hone par ruko" wale check ka rishtedaar hai.

**Interview follow-up.** Ab lock ko har aisi galat try ke baad, jo aakhri na ho, `WRONG` aur bachi tries ki ginti chhaapni hai. Wo print kahan jaayega? Body ke andar, read ke baad, `a != p && tries < 3` se guard karke: wahi test jo loop ka check hai.

**Try ko ek `do-while` loop me padho jo `a != p && tries < 3` tak chale, phir loop ke baad `a == p` se faisla karo: `OPEN tries` ya `BLOCKED`.**
