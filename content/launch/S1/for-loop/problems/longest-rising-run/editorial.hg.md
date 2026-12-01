## Samasya

**Ritwik ke paas Hampi ke ek ticket counter ke `n` dinon ki visitor ginti hai (1 ≤ n ≤ 10^5, har ginti 0 se 10^9 tak). Lagatar dinon ke sabse lambe block ki length chhapo jisme har ginti apne se pehle wali se strictly badi ho. Ek loop use karo.**

```text
Input:  8
        120 150 90 95 140 160 80 100
Output: 4
```

Ye ek stretch problem hai. Loop ko ek saath 2 cheezein dekhni hain: pichhla din (ye dekhne ke liye ki run aage chalta hai ya nahi) aur ab tak ka best run (jawab yaad rakhne ke liye). Har round abhi ka run update karta hai, aur phir best.

## Samasya samjho

**Input.** Pehli line me `n` hai, aur starter ne use pehle hi padh liya hai. Doosri line me `n` gintiyan hain, din 1 pehle. Unhe tum khud, ek ek karke, loop ke andar padhte ho.

- Kya `n` 1 ho sakta hai? **Haan.** Akela ek din length 1 ka block hai, to jawab 1 hai.
- Barabar gintiyon ka kya? `300 300` badhta hua **nahi** hai, kyunki 300, 300 se strictly bada nahi hai. Inme se har din apne aap me length 1 ka block hai.
- Kya jawab `n` ho sakta hai? **Haan**, jab har din pichhle din ko haraaye.
- Kya jawab kabhi 0 hota hai? Nahi. Hamesha kam se kam 1 din hai, to jawab kam se kam 1 hai.

**Output.** Ek poora number: sabse lambe badhte block ki length.

> **Note:** "Strictly bada" ka matlab `>` hai, `>=` nahi. Kal jitni hi ginti wala din run tod deta hai.

## Hal tak pahuncho

Dinon par chalo aur 3 box rakho:

- `prev`: kal ki ginti.
- `run`: us badhte block ki length jo aaj khatam hota hai.
- `best`: ab tak dekha gaya sabse lamba block.

Aaj ki ginti `x` ke liye: agar `x > prev`, to aaj kal ke block ko aage badhata hai, to `run` 1 se badhta hai. Warna aaj ek naya block shuru hota hai, aur `run` 1 banta hai, 0 nahi, kyunki aaj khud usme hai. Uske baad, agar `run > best`, to use save karo. Phir aaj kal ke liye `prev` ban jaata hai.

Din 1 se pehle `prev` har ginti se kam hona chahiye, taaki din 1 length 1 ka run shuru kare. Gintiyan kam se kam 0 hain, to `prev = −1` chalta hai.

**Udaharan 1:** `120 150 90 95 140 160 80 100` → `4`

Kyun ye example? Ye pehla sample hai, aur isme 3 blocks hain: `120 150` (2 din), `90 95 140 160` (4 din) aur `80 100` (2 din). Sabse lamba beech me hai, to jab aakhri block sirf 2 ka hai tab bhi `best` me 4 rehna chahiye.

**Udaharan 2:** `300 300 250 250 200` → `1`

Kyun ye example? Ye doosra sample hai. Gintiyan kabhi nahi badhti. Barabar jodiyan (300, 300) aur (250, 250) run ko todni chahiye. `>=` ke saath code `300 300` ko 2 ka block samjhega.

**Udaharan 3:** `1 2 3 4` → `4`

Kyun ye example? Sabse lamba block bilkul aakhri din tak jaata hai. Agar code `best` ko sirf block tootne par save kare, to yahan block kabhi nahi toot-ta, aur code 0 chhaapta hai. Har round me `best` save karne se ye theek ho jaata hai.

**Udaharan 4:** `5 3 4` → `2`

Kyun ye example? Din 2 run todta hai, aur din 3 naye run ko aage badhata hai. Agar tootne par `run` ko 0 karo, to din 2 gina nahi jaata, aur block `3 4` length 1 ka dikhta hai. 1 par reset karne se naya block shuru karne wala din gina jaata hai.

| Din | x | x > prev? | run | best |
|---|---|---|---|---|
| 1 | 120 | haan | 1 | 1 |
| 2 | 150 | haan | 2 | 2 |
| 3 | 90 | nahi | 1 | 2 |
| 4 | 95 | haan | 2 | 2 |
| 5 | 140 | haan | 3 | 3 |
| 6 | 160 | haan | 4 | 4 |
| 7 | 80 | nahi | 1 | 4 |
| 8 | 100 | haan | 2 | 4 |

**Observations.**

- `run` ek chhote sawaal ka jawab deta hai: "jo badhta block aaj khatam hota hai wo kitna lamba hai?" Use sirf kal ki ginti aur kal ka `run` chahiye.
- `best` saare dinon ka sabse bada `run` hai. Har round me use update karne se aakhri block kabhi nahi bhoolta.
- Tootne par `run` 1 par reset hota hai, kyunki ek din bhi ek block hai.

### Brute force

Har start din se aage chalo jab tak har ginti pichhli ko haraaye, aur sabse lambi chaal rakho.

```text
READ n and the n counts
best ← 0
FOR s FROM 1 TO n:
    e ← s
    WHILE e + 1 ≤ n AND count[e + 1] > count[e]: e ← e + 1
    best ← max(best, e − s + 1)
PRINT best
```

Ise haath se check karna aasaan hai. Par jo list poori badhti ho us par ye lagbhag `n × n / 2` steps chalta hai, `n = 10^5` ke liye lagbhag 5 × 10^9. Isme list aur loop ke andar loop bhi chahiye, jo agle chapters hain.

### Optimal

```text
READ n
prev ← −1, run ← 0, best ← 0
FOR i FROM 1 TO n:
    READ x
    IF x > prev THEN run ← run + 1
    ELSE run ← 1
    IF run > best THEN best ← run
    prev ← x
PRINT best
```

**Ek galat mod: `>` ki jagah `>=`.** Tab barabar gintiyan run ko chalate rehti hain. `5 5 5 5 5` par code 5 chhaapta hai, par koi din pichhle se strictly bada nahi, to jawab 1 hai.

**Ek aur galat mod: `best` sirf tootne par save karna.** "Jab block khatam ho, use `best` se compare karo" likhna natural lagta hai. Par aakhri block loop khatam hone par khatam hota hai, kisi tootne par nahi. `1 2 3 4` par ye code 0 chhaapta hai. Ya to har round me compare karo, ya loop ke baad ek baar aur compare karo.

> **Note:** Loop ke andar order maayne rakhta hai. Pehle `run` update karo, phir `best`, aur uske baad hi `prev = x` set karo. Agar `prev` pehle set karo, to aaj ki tulna khud se hoti hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya har ginti loop ke andar padhte ho, kul `n` baar?
- Kya `prev` har ginti se neeche (−1) shuru hota hai, taaki din 1 length 1 ka run shuru kare?
- Kya test `x > prev` hai, strictly?
- Tootne par kya `run` 1 banta hai, 0 nahi?
- Kya `best` har round me update hota hai, taaki aakhri block gina jaaye?
- Kya `1 2 3 4` par 4 chhapta hai, aur `5 5 5 5 5` par 1?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `120 150 90 95 140 160 80 100` par code ka dry run karte hain.

[[visual:rising-run-dry-run]]

| Step | x | pehle prev | run | best |
|---|---|---|---|---|
| din 1 | 120 | −1 | 1 | 1 |
| din 2 | 150 | 120 | 2 | 2 |
| din 3 | 90 | 150 | 1 | 2 |
| din 6 | 160 | 140 | 4 | 4 |
| din 8 | 100 | 80 | 2 | 4 |

Loop ke baad `best` 4 hai, aur 4 chhapta hai.

**Time complexity (samay) kya hai?** O(n): ek loop, har din kuch checks. Brute force sabse bure case me O(n²) hai.

**Space complexity kya hai?** O(1): bas `prev`, `run`, `best` aur `x`. Gintiyan kabhi store nahi hoti.

**Dilchasp observations.**

- Ek sign badalne se sawaal badal jaata hai. `x < prev` sabse lamba girta block deta hai, aur `x == prev` barabar dinon ka sabse lamba block. 3 box wahi rehte hain.
- "Aaj khatam hone wala best block" idea `juice-stall-best-streak` me phir aata hai, jahan hum best length ki jagah aaj khatam hone wala best sum rakhte hain.

**Aam galtiyan.**

- `>` ki jagah `>=`, to barabar din run badhate hain.
- `best` sirf run tootne par update karna, to aakhri din tak jaane wala run kho jaata hai.
- `run` ko 1 ki jagah 0 par reset karna.
- Loop se pehle `run` ko 1 se shuru karna. Din 1 use 2 bana deta hai, aur har jawab 1 zyada aata hai.
- Tulna se pehle `prev = x` set karna.

> **Note:** Ek aisi list test karo jo end tak badhti jaaye, aur ek barabar values ki list. Dono milkar is loop ke zyada tar galat versions pakad leti hain.

**Related problems.** `best-single-trade` bhi dinon ko order me dekhta hai aur beete waqt ki ek value rakhta hai. `juice-stall-best-streak` sums ke liye wahi "aaj khatam" idea use karta hai, negative numbers ke saath.

**Interview follow-up.** Sabse lamba block kis din shuru hota hai, ye bhi kaise chhapoge? Ek box `start` rakho jo har baar `run` ke 1 par reset hone par `i` ban jaaye. Jab `run`, `best` ko haraaye, to `bestStart = start` bhi save karo. Tie par pehla block rakhne ke liye strict `>` use karo.

**`prev`, `run` aur `best` rakho; `run` sirf `x > prev` par badhao, warna 1 par reset karo, har round me `best` update karo, aur `prev` ko sabse aakhir me `x` par le jao.**
