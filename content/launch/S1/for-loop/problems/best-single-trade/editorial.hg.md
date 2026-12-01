## Samasya

**Bhagwan ko `n` dinon ka pyaaz ka daam pata hai (1 ≤ n ≤ 10^5, har daam 1 se 10^9 tak). Wo ek baar khareedta hai aur kisi baad ke din ek baar bechta hai. Sabse bada profit chhapo, ya 0 agar profit mumkin hi nahi. Ek loop use karo jo ab tak ka sabse kam daam rakhe.**

```text
Input:  6
        30 22 41 18 35 27
Output: 19
```

Yahan dinon ka order maayne rakhta hai. Sabse kam daam 18 hai, aur sabse zyada 41, par 41, 18 se pehle aata hai, isliye wo trade allowed nahi hai. Loop ko beete hue din sahi tarah yaad rakhne hain: use bas ab tak ka sabse sasta din chahiye.

## Samasya samjho

**Input.** Pehli line me `n` hai, aur starter ne use pehle hi padh liya hai. Doosri line me `n` daam hain, din 1 pehle. Unhe tum khud, ek ek karke, loop ke andar padhte ho.

- Kya `n` 1 ho sakta hai? **Haan.** Bechne ke liye koi baad ka din nahi hai, to jawab 0 hai.
- Kya daam sirf gir sakte hain? **Haan.** Tab har trade me nuksaan hai. Bhagwan trade hi nahi karta, aur jawab 0 hai, kabhi negative number nahi.
- Kya 2 dinon ka daam same ho sakta hai? **Haan.** Same daam par khareed kar bechne se 0 profit hota hai.
- Kya profit `int` limit paar kar sakta hai? Nahi. Sabse bada profit 10^9 − 1 hai, jo aa jaata hai.

**Output.** Ek poora number: sabse bada profit, ya 0.

> **Note:** "Baad ke din becho" hi asli niyam hai. Din ke hisaab se khareedne ka din pehle aana chahiye. Isliye jawab bas sabse zyada daam minus sabse kam daam nahi hai.

## Hal tak pahuncho

Har din ko ek mumkin **bechne** ka din socho. Agar Bhagwan aaj `p` daam par bechta hai, to uski sabse achhi khareed aaj se pehle ka sabse sasta din thi. To aaj ka profit `p − low` hai, jahan `low` aaj se pehle dekha gaya sabse kam daam hai. Jawab in sab dinon me sabse achha hai.

Isse 2 box wala ek loop banta hai: `low` (ab tak ka sabse sasta daam) aur `best` (ab tak ka sabse achha profit). Har daam ke liye pehle profit check karo, phir `low` update karo.

**Udaharan 1:** `30 22 41 18 35 27` → `19`

Kyun ye example? Ye pehla sample hai, aur isme ek jaal hai. Sabse kam daam 18, sabse zyada daam 41 ke baad aata hai. Din 2 par 22 me khareed kar din 3 par 41 me bechne se 19 milta hai. 18 me khareed kar 35 me bechne se sirf 17. "Sabse zyada minus sabse kam" 41 − 18 = 23 bolta, jiske liye khareedne se pehle bechna padta.

**Udaharan 2:** `50 42 42 37` → `0`

Kyun ye example? Ye doosra sample hai. Daam kabhi upar nahi jaata. Har mumkin trade me nuksaan ya 0 hai, to jawab 0 hai. Hamara `best` 0 se shuru hota hai aur koi use haraata nahi.

**Udaharan 3:** `40 10 25 30` → `20`

Kyun ye example? Sabse achha khareed ka din, din 2 hai, din 1 nahi. Din 2 par `low` 10 banta hai, aur din 4 par 30 me bechne se profit 20 hai. Agar `low` kisi badi value ki jagah 0 se shuru ho, to koi daam kabhi 0 se neeche nahi hota, `low` 0 hi rehta hai, aur code 40 chhaapta hai jaise pyaaz muft the.

**Udaharan 4:** `7` → `0`

Kyun ye example? Sirf 1 din. Us din khareedne ke liye koi pehle ka din nahi hai. Hamara `low` har daam se upar shuru hota hai, to `7 − low` negative hai, aur `best` 0 hi rehta hai.

| Din | Daam p | p − low | best | baad me low |
|---|---|---|---|---|
| 1 | 30 | negative | 0 | 30 |
| 2 | 22 | −8 | 0 | 22 |
| 3 | 41 | 19 | 19 | 22 |
| 4 | 18 | −4 | 19 | 18 |
| 5 | 35 | 17 | 19 | 18 |
| 6 | 27 | 9 | 19 | 18 |

**Observations.**

- Loop `low` update karne se **pehle** profit check karta hai. Isliye `low` hamesha pehle ke din se aata hai (ya usi din se, jo 0 deta hai aur koi nuksaan nahi karta).
- `low` ko har mumkin daam se upar shuru hona chahiye. Daam 10^9 tak jaate hain, isliye hum 1000000001 lete hain.
- `best` 0 se shuru hota hai, jiska matlab hai "trade mat karo". Isi se jawab kabhi negative nahi hota.

### Brute force

Dinon ki har jodi try karo: din `a` par khareedo, kisi baad ke din `b` par becho.

```text
READ n and the n prices
best ← 0
FOR a FROM 1 TO n:
    FOR b FROM a + 1 TO n:
        IF price[b] − price[a] > best THEN best ← price[b] − price[a]
PRINT best
```

Ye niyam shabd-ba-shabd hai, isliye achha check hai. Par isme lagbhag `n × n / 2` rounds lagte hain: `n = 10^5` ke liye 5 × 10^9, bahut dheema. Isme daamon ki list aur loop ke andar loop bhi chahiye, jo agle chapters me aate hain.

### Optimal

```text
READ n
low ← 1000000001, best ← 0
FOR i FROM 1 TO n:
    READ p
    IF p − low > best THEN best ← p − low
    IF p < low THEN low ← p
PRINT best
```

**Ek galat mod: sabse zyada minus sabse kam.** Bahut logon ka pehla idea yahi hota hai. Par ye dinon ka order ignore karta hai. Girte daamon `9 7 4 3 1` par ye 8 bolta hai, jabki har asli trade me nuksaan hai. Loop me "ab tak ka sabse zyada" aur "ab tak ka sabse kam" rakhne se bhi madad nahi milti, kyunki sabse zyada wala sabse kam wale se pehle ke din ka ho sakta hai.

**Ek aur galat mod: `low` 0 se shuru karna.** Tab `p < low` kabhi sach nahi hota, `low` 0 hi rehta hai, aur profit bas sabse zyada daam ban jaata hai. Start value har daam se badi honi chahiye.

> **Note:** Bechne ke din ko sirf sabse sasta **pehle ka** din chahiye. Saare purane daam yaad rakhne ki zaroorat nahi, sirf unka minimum. Isiliye ek box kaafi hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya har daam loop ke andar padhte ho, kul `n` baar?
- Kya `low` 10^9 se upar shuru hota hai, aur `best` 0 se?
- Kya `low` update karne se pehle profit check karte ho?
- Kya `p − low` ko `best` se `>` ke saath compare karte ho?
- Kya girti list par 0 chhapta hai, kabhi negative number nahi?
- Kya pehle sample par 19 chhapta hai, 23 nahi?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `30 22 41 18 35 27` par code ka dry run karte hain.

[[visual:trade-dry-run]]

| Step | p | low | best |
|---|---|---|---|
| start | – | 1000000001 | 0 |
| din 1 | 30 | 30 | 0 |
| din 2 | 22 | 22 | 0 |
| din 3 | 41 | 22 | 19 |
| din 4 | 18 | 18 | 19 |
| din 5 | 35 | 18 | 19 |
| din 6 | 27 | 18 | 19 |

Loop ke baad `best` 19 hai, aur 19 chhapta hai.

**Time complexity (samay) kya hai?** O(n): ek loop, har din 2 checks. Brute force O(n²) hai.

**Space complexity kya hai?** O(1): bas `low`, `best` aur `p`. Daam kabhi store nahi hote.

**Dilchasp observations.**

- Din 4 par naya low 18 turant `best` nahi sudhaarta. Wo sirf baad ke dinon ki madad karta hai, aur yahan koi baad ka din utna ooncha nahi bikta. Loop dono mauke khule rakhta hai.
- Yahi "aaj khatam hone wala best" soch `juice-stall-best-streak` me phir aati hai, jahan har din ka best block pichhle din se banta hai.

**Aam galtiyan.**

- Sabse zyada minus sabse kam, dinon ka order ignore karke.
- `low` 0 se shuru karna, to profit sabse zyada daam ban jaata hai.
- Sirf padosi dinon ko check karna (`p − yesterday`), jo aur pichhle khareed ke din ko chhod deta hai. `40 10 25 30` par ye 15 deta hai, 20 nahi.
- `best` ko pehle din ke profit se shuru karna, jo negative ho sakta hai.
- Saare daam store karna jab ek box kaafi hai.

> **Note:** Hamesha ek aisi list test karo jo sirf girti ho. Ye dekhne ka sabse tez tareeka hai ki solution "trade na karna" allowed hai ye bhoolta hai ya nahi.

**Related problems.** `second-largest-value` isi tarah ek loop me 2 chalti values rakhta hai. `longest-rising-run` bhi dinon ko order me dekhta hai aur abhi ke hisse ko dekhte hue "ab tak ka best" rakhta hai.

**Interview follow-up.** Agar Bhagwan kai baar khareed-bech sake, par ek waqt me sirf ek lot rakhe, to? Tab use har badhat leni chahiye: jab bhi aaj ka daam kal se zyada ho, `p − yesterday` jodo. Loop ek hi pass rehta hai, kal ke daam ke liye ek box ke saath.

**Har din ko bechne ka din maano, pehle ka sabse kam daam ghatao, inme se best rakho jahan `best` 0 se shuru ho, aur profit check karne ke baad hi `low` update karo.**
