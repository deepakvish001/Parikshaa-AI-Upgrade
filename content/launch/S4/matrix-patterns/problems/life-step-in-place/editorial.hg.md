## Samasya

**Lamps ka ek grid diya hai, `1` jalti aur `0` bujhi. Har lamp ko ek hi pal me uske zyada se zyada 8 padosiyon par ek niyam se badlo: jalti lamp 2, 3 ya 4 jalte padosiyon par jalti rehti hai, bujhi lamp theek 3 par jal jaati hai. Ye `t` raaton tak karo aur grid print karo.**

```
Input:
3 3 1
010
011
110

Output:
011
011
111
```

Beech wala ghar `(1, 1)` jal raha hai aur uske 4 padosi jal rahe hain, to wo jalta rehta hai. Bujhe ghar `(0, 2)` ke theek 3 padosi jal rahe hain, `(0, 1)`, `(1, 1)` aur `(1, 2)`, to wo jal jaata hai, aur `(2, 2)` bhi. Bujhe ghar `(1, 0)` ke 4 padosi jal rahe hain, 3 nahi, to wo bujha rehta hai.

## Samasya samjho

Turant code par mat koodo. Niyam khud chhota hai. Is problem ka mushkil hissa statement ka 1 phrase hai: **saare ghar ek hi pal me faisla karte hain**.

Chalo statement ko todte hain:

- **Grid:** `0` aur `1` ki `n` rows aur `m` columns. Is editorial me rows aur columns 0 se gine jaate hain.
- **Padosi:** `(i - 1 .. i + 1, j - 1 .. j + 1)` wale ghar, `(i, j)` khud ke bina, aur sirf wo jo grid ke andar hain. Kone wale ghar ke 3 padosi hain, kinare wale ke 5, andar wale ke 8.
- **Jalti lamp ka niyam:** wo jalti rehti hai jab jalte padosiyon ki ginti 2, 3 ya 4 ho. 0 ya 1 par wo bujhti hai, aur 5 ya zyada par bhi bujhti hai.
- **Bujhi lamp ka niyam:** wo jalti hai jab theek 3 padosi jal rahe hon. Kisi aur ginti par wo bujhi rehti hai.
- **Ek hi pal me:** har ghar lamps ko **raat ki shuruaat jaisi** dekhta hai. Agar ghar `(0, 2)` aaj raat jalta hai, to ghar `(1, 1)` ko wo nayi roshni kal raat tak nahi dikhni chahiye. **Yahi zaroori hissa hai.**

Ye raha Sample 1, har cell me jalte padosiyon ki ginti ke saath:

```
grid      lit neighbours
0 1 0     2 2 3
0 1 1     4 4 3
1 1 0     2 3 3
```

Ise niyam ke saath cell by cell padho: `(0, 0)` 2 ke saath bujha hai, 0 rehta hai. `(0, 1)` 2 ke saath jal raha hai, 1 rehta hai. `(0, 2)` 3 ke saath bujha hai, 1 ban jaata hai. `(1, 0)` 4 ke saath bujha hai, 0 rehta hai. `(1, 1)` 4 ke saath jal raha hai, 1 rehta hai. `(1, 2)` 3 ke saath jal raha hai, 1 rehta hai. `(2, 0)` 2 ke saath jal raha hai, 1 rehta hai. `(2, 1)` 3 ke saath jal raha hai, 1 rehta hai. `(2, 2)` 3 ke saath bujha hai, 1 ban jaata hai. Isse `011 / 011 / 111` milta hai.

> **Note:** Interview me sabse pehle poochho "cells ek saath update hote hain ya ek ek karke?". Ek ek karke update me jawab us order par tika hota hai jisme tum cells par jaate ho, aur wo alag problem hai. Yahan statement ek saath kehta hai, aur hal ki har line ko iska maan rakhna hai.

Hal ki shakal, details jaanne se pehle:

```
read n, m, t and the grid -> repeat t times: decide every cell from tonight's grid -> print the grid
```

### Input ke sawaal

- Grid kitna bada hai? **1 × 1 se 300 × 300 tak**, yaani `9 · 10^4` gharon tak.
- Kitni raatein? **0 se 10 tak.** `t = 0` par kuch nahi badalta.
- Row kaise di jaati hai? **`m` characters ki 1 string ki tarah,** lamps ke beech koi space nahi.
- Kya grid 1 row ya 1 column ho sakta hai? **Haan.** Tab har ghar ke zyada se zyada 2 padosi hain, to koi bujhi lamp kabhi nahi jal sakti, aur jalti lamp tabhi rehti hai jab uske dono padosi jal rahe hon.

### Output ke sawaal

- Kya print hota hai? **`t` raaton ke baad poora grid,** usi format me: `m` characters ki `n` strings.
- Kya sab kuch bujha ho sakta hai? **Haan.** Tab zeros ki `n` lines print karo, kabhi khaali line nahi.
- Kya hamesha theek 1 jawab hai? **Haan.** Har lamp niyam se tay hoti hai, to har raat ke baad grid tay hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch gaon haath se chalaate hain.

**Example 1:** Sample 1, upar wala 3 × 3 grid `t = 1` ke saath → `011 / 011 / 111`.

**Kyun ye example?** Isme har tarah ka faisla hai: jalti lamps jo 2, 3 aur 4 padosiyon par rehti hain, bujhi lamps jo 3 par jalti hain, aur ek bujhi lamp 4 ke saath jo bujhi rehti hai. Aur beech wala ghar dikhata hai ki jalti lamp ke liye 4 bhi chalta hai, jahan hamara niyam "2 ya 3" wale mashhoor niyam se alag hai.

**Example 2:** `1 5 1` `11111` ke saath → `01110`.

**Kyun ye example?** Akeli row. Har kinare wale ghar ka sirf 1 padosi hai aur wo bujhta hai; andar ke 3 me se har ek ke 2 jalte padosi hain aur wo rehte hain. Ye grid ke kinare sabse saadi shakal me check karta hai.

**Example 3:** `3 3 1` jisme saari lamps jal rahi hain → `101 / 000 / 101`.

**Kyun ye example?** Kono ke 3 jalte padosi hain aur wo rehte hain. Kinare wale gharon ke 5 hain aur beech wale ke 8: bahut bheed, bujh jaao. Ye upari seema 4 check karta hai, aur ye ki kone ke sirf 3 padosi hain, 8 nahi.

**Example 4:** Sample 3, `2 3 2` `111 / 111` ke saath → `000 / 000`.

**Kyun ye example?** Isme 2 raatein hain. Raat 1 `101 / 101` deti hai (kono ke 3, beech wale gharon ke 5). Raat 2 us naye grid se shuru hoti hai: har kone ka ab sirf 1 jalta padosi hai aur wo bujhta hai, aur har beech wala ghar 4 jalte padosiyon ke saath bujha hai, 3 nahi, to wo bujha rehta hai. Poora gaon andhera ho jaaye to bhi zeros print karne hain.

Chalo Example 1 haath se karte hain, usi order me jisme program karega: row by row, left se right, `(0, 0)` se. Har ghar ke liye hum **asli** grid me jalte padosi ginte hain.

- `(0, 0)`: padosi `(0, 1) = 1`, `(1, 0) = 0`, `(1, 1) = 1`: 2 jalte. Bujha, 3 nahi: `0` rehta hai.
- `(0, 1)`: padosi `(0, 0)`, `(0, 2)`, `(1, 0)`, `(1, 1)`, `(1, 2)` = `0, 0, 0, 1, 1`: 2 jalte. 2 ke saath jalta: `1` rehta hai.
- `(0, 2)`: padosi `(0, 1)`, `(1, 1)`, `(1, 2)` = `1, 1, 1`: 3 jalte. 3 ke saath bujha: `1` ban jaata hai.
- `(1, 0)`: padosi `(0, 0)`, `(0, 1)`, `(1, 1)`, `(2, 0)`, `(2, 1)` = `0, 1, 1, 1, 1`: 4 jalte. Bujha, 3 nahi: `0` rehta hai.
- `(1, 1)`: aas-paas ke saare 8: `0, 1, 0, 0, 1, 1, 1, 0`: 4 jalte. 4 ke saath jalta: `1` rehta hai.
- `(1, 2)`: `(0, 1)`, `(0, 2)`, `(1, 1)`, `(2, 1)`, `(2, 2)` = `1, 0, 1, 1, 0`: 3 jalte. `1` rehta hai.
- `(2, 0)`: `(1, 0)`, `(1, 1)`, `(2, 1)` = `0, 1, 1`: 2 jalte. `1` rehta hai.
- `(2, 1)`: `(1, 0)`, `(1, 1)`, `(1, 2)`, `(2, 0)`, `(2, 2)` = `0, 1, 1, 1, 0`: 3 jalte. `1` rehta hai.
- `(2, 2)`: `(1, 1)`, `(1, 2)`, `(2, 1)` = `1, 1, 1`: 3 jalte. 3 ke saath bujha: `1` ban jaata hai.

Observations:

- **Har faisle ko sirf ghar ke aas-paas ka 3 × 3 square chahiye,** grid ke kinaaron par kata hua. Ye zyada se zyada 8 reads hain.
- **Har faisle ko purana grid padhna hai.** Kaagaz par humne asli grid saamne rakha. Program chalte chalte grid me likhta hai, to use purane values kahin rakhne padte hain.
- **Raat ke dauraan cell ki 2 haalatein maayne rakhti hain:** aaj raat wo kya hai aur kal kya hoga. Har ek bas 1 bit hai.

**Pehle ek galat mod.** Seedha program grid ko in place update karta hai: ginti nikaalo, naya 0 ya 1 likho, aage badho. Example 1 par pehle 4 gharon tak wo humse sehmat hai, aur `(0, 2)` sahi se `1` ban jaata hai. Phir wo beech wale `(1, 1)` par pahunchta hai. Uska padosi `(0, 2)` ab `1` hai (abhi likha gaya), to beech wala 4 ki jagah 5 jalte padosi ginta hai, aur bujh jaata hai. Wahan se nuksaan phailta hai: `(2, 0)` ab bujha beech wala dekhta hai aur 1 ginta hai, to bujh jaata hai, aur `(2, 1)` bhi 1 ginta hai aur bujhta hai. Program `011 / 001 / 000` print karta hai. **Par ye galat jawab deta hai!** Jawab `011 / 011 / 111` hai. **Seekh: jab saare cells ek hi pal me badalte hain, har read ko purana value dikhna chahiye. Purane value ki jagah naya value likhna wo jaankari mita deta hai jo baad ke cells ko abhi bhi chahiye.**

**Doosra galat mod.** Padosi ginne ke liye poore 3 × 3 square par loop chala kar jo jal raha hai use jodna lalchaata hai, ye bhoolte hue ki square me ghar khud bhi hai. Example 1 par beech wala `(1, 1)` jal raha hai aur ab 5 ginta hai, to bujh jaata hai; `(0, 1)` 3 ginta hai aur rehta hai, jo us cell ke liye bug chhupa deta hai. Output `011 / 001 / 111` ban jaata hai. **Par ye galat jawab deta hai!** **Seekh: `(a, b) = (i, j)` ko chhodo, ya loop ke baad cell ka apna bit ghatao. Bujha cell ye bug chhupa leta hai, kyunki wo 0 jodta hai, isliye ise jalte cells se test karo.**

**Teesra galat mod.** Kuch programs kinaaron ke checks se bachne ke liye ghuma kar jodte hain: row `-1` row `n - 1` ban jaati hai, column `m` column 0. Wo alag gaon hai, ring ki shakal ka. Sirf border jalte 4 × 4 grid me kona `(0, 0)` ke 2 sachche jalte padosi hain aur wo jalta rehta hai, par ghumaane par wo `(3, 3)`, `(3, 0)`, `(3, 1)`, `(0, 3)` aur `(1, 3)` bhi dekhta hai, kul 7 jalte, aur bujh jaata hai. **Seekh: grid ke bahar ghar hain hi nahi. 3 × 3 square ko kinaaron par kaato.**

**Kya koi chalaak order saade in-place update ko bacha sakta hai?** Sawaal theek hai: agar dikkat pehle se badle padosiyon ko padhne ki hai, to shayad grid ko kisi aur order me chalna usse bacha le. Aisa nahi hota. Tum koi bhi order chuno, padosiyon ki ek jodi me jo ghar aakhir me aata hai use lo: doosra pehle hi badal chuka hai. Har ghar ke padosi har disha me hain (upar, neeche, left, right aur tirchhe), to row-major order me upar aur left wale ghar hamesha naye hain, ulte order me neeche aur right wale, aur column by column order bas dikkat ko khiskaata hai. Jaise hi 2 padosi ghar hain, koi read naya value dekhta hai. **Purane values kahin rakhne hi padte hain,** aur sawaal sirf ye hai ki kahan: doosre grid me, ya unhi cells ke andar.

### Brute force

Pehle galat mod ka ilaaj hai ek aisi copy se padhna jo nahi badalti. Sabse dheema sahi tareeka ye har ghar ke liye karta hai: poore grid ki copy banao, phir copy se ghar ka faisla karo.

```
repeat t times:
    tonight = copy of grid
    for each house (i, j):
        old = copy of tonight
        count the lit neighbours of (i, j) in old
        grid[i][j] = the rule applied to old[i][j] and the count
```

Ye sahi hai: `old` hamesha raat ki shuruaat wala grid hai. Par har copy `n · m` characters ki hai, aur har ghar ke liye 1 copy hai. 300 × 300 grid par ye har raat `9 · 10^4 · 9 · 10^4 ≈ 8 · 10^9` characters hain, aur 10 raaton tak. C++ me hamare sabse bade tests par ye lagbhag 11 seconds leta hai, jabki limit 1 second hai. Ye ek asli galti hai: programmer jaanta tha ki copy chahiye, par usne use loop ke bahar ki jagah andar rakh diya.

### Better

Har raat ek baar copy karo. `tonight` raat bhar nahi badalta, to har ghar use padh sakta hai:

```
repeat t times:
    tonight = copy of grid
    for each house (i, j):
        count the lit neighbours of (i, j) in tonight
        grid[i][j] = the rule applied to tonight[i][j] and the count
```

Ye har raat `O(n · m)` hai, kul `O(n · m · t)`, limits par lagbhag `8 · 10^6` padosi reads, jo tez hai. Iski akeli keemat memory hai: `n · m` cells ka doosra grid. Is problem ke liye ye theek hai. Par ye chapter **in-place** techniques ke baare me hai, aur interview me agla sawaal lagbhag hamesha hota hai "ab doosre grid ke bina karo".

### Optimal

Cell me `0` ya `1` hai, to wo `int` ka sirf bit 0 use karta hai. Baaki bits khaali hain. **Aaj raat ki lamp bit 0 me aur kal ki lamp bit 1 me rakho, usi cell me.** Raat ke dauraan har cell 4 me se 1 value rakhta hai:

| value | bit 1 (kal) | bit 0 (aaj raat) | matlab |
|---|---|---|---|
| 0 | 0 | 0 | bujhi, bujhi rehti hai |
| 1 | 0 | 1 | jalti, bujh jaati hai |
| 2 | 1 | 0 | bujhi, jal jaati hai |
| 3 | 1 | 1 | jalti, jalti rehti hai |

Raat ke 2 passes hain:

**Pass 1: faisla karo.** Har cell ke liye jalte padosi **sirf bit 0** padh kar gino: `g[a][b] & 1`. Is pass me bit 0 kabhi nahi badalta, to har read aaj raat ki lamp dekhta hai, un cells ke liye bhi jinka faisla ho chuka. Phir niyam lagao aur result bit 1 me rakho: `g[i][j] |= new << 1`.

**Pass 2: kal ko aaj me laao.** Har cell ke liye `g[i][j] >>= 1`. Bit 1 bit 0 me utar aata hai, aur purana bit 0 gir jaata hai. Ab grid me phir se saade `0` aur `1` hain, agli raat ke liye taiyaar.

Chalo Example 1 encoding ke saath chalaate hain. Pass 1, row by row:

- `(0, 0)`: 0, 2 jalte ke saath → naya 0 → `0` rakhta hai.
- `(0, 1)`: 1, 2 ke saath → naya 1 → `3` rakhta hai.
- `(0, 2)`: 0, 3 ke saath → naya 1 → `2` rakhta hai.
- `(1, 0)`: 0, 4 ke saath → naya 0 → `0` rakhta hai.
- `(1, 1)`: 1, 4 ke saath. Uska padosi `(0, 2)` ab `2` rakhta hai, par `2 & 1 = 0`, to wo ab bhi bujha gina jaata hai, theek aaj raat jaisa. Naya 1 → `3` rakhta hai.
- `(1, 2)`: 1, 3 ke saath → `3` rakhta hai.
- `(2, 0)`: 1, 2 ke saath → `3` rakhta hai.
- `(2, 1)`: 1, 3 ke saath → `3` rakhta hai.
- `(2, 2)`: 0, 3 ke saath → `2` rakhta hai.

Pass 1 ke baad grid `0 3 2 / 0 3 3 / 3 3 2` hai. Pass 2 har cell ko right shift karta hai: `0 1 1 / 0 1 1 / 1 1 1`. Yahi expected output hai, aur pehle galat mod ka jaal gayab hai: beech wale ne `(0, 2)` ko `2 & 1 = 0` padha.

> **Note:** Yahi idea doosre codes ke saath bhi chalta hai, jaise "`-1` matlab aaj jalti par kal bujhi, `2` matlab aaj bujhi par kal jalti", aur kai hal wahi use karte hain. Bits zyada saaf hain: aaj padhna hamesha `& 1` hai, kal padhna hamesha `>> 1`, aur khaas values ki koi table nahi chahiye. Ye badhta bhi hai: 8 bits ke saath tum 1 `int` me 8 raaton ka itihaas rakh sakte ho.

**C++.**

```cpp
for (int night = 0; night < t; night++) {
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            int lit = 0;
            for (int a = max(0, i - 1); a <= min(n - 1, i + 1); a++)
                for (int b = max(0, j - 1); b <= min(m - 1, j + 1); b++)
                    if ((a != i || b != j) && (g[a][b] & 1)) lit++;
            int now = (g[i][j] & 1) ? (lit >= 2 && lit <= 4) : (lit == 3);
            g[i][j] |= now << 1;
        }
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) g[i][j] >>= 1;
}
```

`max(0, i - 1)` aur `min(n - 1, i + 1)` square ko kinaaron par kaatte hain, to koi index grid se bahar nahi jaata. `(a != i || b != j)` ghar khud ko chhodta hai. Comparison `lit >= 2 && lit <= 4` ek `bool` hai, jo `now` me rakhne par 0 ya 1 ban jaata hai.

**Java.**

```java
for (int night = 0; night < t; night++) {
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            int lit = 0;
            for (int a = Math.max(0, i - 1); a <= Math.min(n - 1, i + 1); a++)
                for (int b = Math.max(0, j - 1); b <= Math.min(m - 1, j + 1); b++)
                    if ((a != i || b != j) && (g[a][b] & 1) == 1) lit++;
            boolean on = (g[i][j] & 1) == 1 ? (lit >= 2 && lit <= 4) : (lit == 3);
            g[i][j] |= (on ? 1 : 0) << 1;
        }
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) g[i][j] >>= 1;
}
```

Java `boolean` ko khud number me nahi badalta, to `(on ? 1 : 0)` ye karta hai. Saath hi, Java me `g[a][b] & 1` ek `int` hai, aur `if` ko `boolean` chahiye, isliye code use `== 1` se compare karta hai. Brackets par dhyaan do: `g[a][b] & 1 == 1` ko `g[a][b] & (1 == 1)` padha jaayega aur wo compile nahi hoga.

**Ye sahi kyun hai?** Pass 1 me akela write `g[i][j] |= ...` hai, jo bit 1 set karta hai aur bit 0 ko kabhi nahi chhoota. Saare reads bit 0 lete hain. To pass 1 ki har ginti aaj raat ki lamps se nikalti hai, theek waise jaise saare ghar ek hi pal me faisla karte. Har cell ka bit 1 uski apni aaj ki value aur ginti par lagaaya niyam hai, to pass 2 ke baad har cell kal ki lamp rakhta hai. Har raat saade 0/1 values se shuru hoti hai, to yahi tark saari `t` raaton ke liye dohrata hai.

**Complexity ke khaane.** Brute force `O((n · m)^2 · t)` hai. Har raat copy `O(n · m · t)` time aur `O(n · m)` extra memory hai. Kya time behtar ho sakta hai? Har raat har ghar ka faisla hona hai, aur har faisla uske padosiyon par tika hai, to har raat `O(n · m)` farsh hai. Encoding wahi time rakhti hai aur extra memory `O(1)` tak le aati hai.

## Code likho

Agar 2 bits aur 2 passes saaf hain, to code chhota hai. Pehle sanity checks:

- Kya saare padosi reads `& 1` use karte hain, kabhi poora value nahi?
- Kya ginte waqt cell khud chhoota hai?
- Kya square kinaaron par `max(0, ...)` aur `min(n - 1, ...)` se kata hai, `%` se ghumaaya nahi?
- Kya niyam dono haalaton ke liye sahi hai: jalti 2 se 4 par rehti hai, bujhi theek 3 par jalti hai?
- Kya shift `>>= 1` poora grid tay hone ke baad hota hai, pass 1 ke andar nahi?
- `t = 0` ke saath kya program grid bina badle print karta hai?
- Kya output `n` lines ki 1 string me bana hai?

**Grid padhne ke baare me.** Har row `0110` jaisi 1 string me aati hai. C++ use `cin >> row` se padhta hai aur har character ko `row[j] - '0'` se number banata hai. Java use `in.next()` aur `row.charAt(j) - '0'` se padhta hai. Print karna ulta chalta hai: `'0' + g[i][j]`.

**Brute force ke khilaaf test karo.** Ek chhoti script jo 6 × 6 tak ke random grids random `t` ke saath banaye, aur tez program ko saade "har raat naya grid" wale program se milaaye, saare 3 galat mod kuch hi koshishon me pakad leti hai. Saada in-place update lagbhag turant fail hota hai. Khud ki ginti ko aisa jalta cell chahiye jiski sachchi ginti 1 ya 4 ho, jo random grids aksar dete hain. Ghumaav ko kinaare par jalta ghar chahiye jo door ke kinaare ke jalte ghar ke saamne ho, jo chhote grids me bhi aam hai.

[[code-tabs]]

C++ aur Java programs line by line milte hain. C version grid ko 1 flat array `g[i * m + j]` me rakhta hai aur kinaare `max` aur `min` ki jagah `a >= 0 && a < n` se check karta hai; asar wahi hai. Python version square ki har row ko slice `g[a][lo:hi]` se ginta hai, jo Python me chhota aur tez hai, aur shuru me cell ka apna bit ghata deta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhte hain ki har ghar bit 0 se apne jalte padosi ginta hai aur kal ki lamp bit 1 me rakhta hai, to cells 0, 1, 2 aur 3 se bhar jaate hain. Raat ke ant me har cell 1 bit right shift hota hai.

[[visual:kesarpur-lamps-dry-run]]

Raat ke dauraan grid `0 3 2 / 0 3 3 / 3 3 2` ban jaata hai. Shift ke baad wo `011 / 011 / 111` hai.

**Time complexity:** har raat pass 1 me har cell par ek baar jaati hai aur zyada se zyada 8 padosi padhti hai, aur pass 2 me har cell par ek baar aur. Ye har raat `O(n · m)` aur kul `O(n · m · t)` hai: limits par lagbhag `9 · 10^4 · 9 · 10 ≈ 8 · 10^6` reads, jabki 10 raaton me brute force ke lagbhag `8 · 10^10` character copies hain.

**Space complexity:** grid ke alawa `O(1)` extra. Grid `int` (ya C me characters) ki tarah rakha hai, aur 2 bits aaraam se aa jaate hain.

Dilchasp observations:

- **Cell ke paas faltu bits hain.** Jab bhi values chhoti hon, bina use ke bits jaankari ki doosri parat le ja sakte hain. Ye wahi "in-place marking" idea hai jo pehli row aur column ko flags ki tarah use karna.
- **Reads aur writes alag bits chhoone chahiye.** Sahi hone ka poora tark yahi hai: pass 1 sirf bit 1 likhta hai aur sirf bit 0 padhta hai.
- **Niyam bas 2 lines hai.** Numbers badlo (2 se 4 par rehna, 3 par jalna) aur program wahi rehta hai. Sirf condition badalti hai.
- **Ab order maayne nahi rakhta.** Encoding ke saath cells par column by column ya ulta jaana wahi jawab deta hai. Saade in-place update ke saath har order alag galat jawab deta hai.
- **Lines aur columns shaant hain.** Akeli row ya column kabhi bujhi lamp nahi jala sakta, kyunki wahan kisi ghar ke 3 padosi nahi hain.

Humne kaise test kiya:

- Har raat naya grid banane wale brute force ne har chhota test check kiya.
- Sample 1 aur kai random tests saade in-place update ko pakadte hain.
- Saare jalte grids, aur theek 1 ya 4 jalte padosiyon wale jalte ghar, ghar ko khud ginna pakadte hain.
- Sirf border jalte grids kinaaron ko ghuma kar jodna pakadte hain.
- Akeli rows, akele columns aur 1 × 1 grids kinaaron ka kaatna check karte hain.
- `t = 0`, saare bujhe grids aur andhere ho jaane wale grids saade cases check karte hain.
- 5 se 10 raaton wale 300 × 300 grids har ghar ke liye bani copy ko pakadte hain.

Aam galtiyan:

- Raat ke dauraan naya 0 ya 1 seedha grid me likhna.
- Ghar ko uska apna padosi ginna.
- `%` se kinaaron ko ghuma kar jodna.
- Pass 1 me `g[a][b] & 1` ki jagah `g[a][b]` padhna, jo value 2 ya 3 ko "jalti" ginta hai.
- Cell ka faisla hote hi use pass 1 ke andar right shift kar dena, jo phir se saada in-place bug hai.
- Grid ko har raat ek baar ki jagah cell loop ke andar copy karna.

Is chapter ke related problems: `zero-rows-cols-marking` (pehli row aur column ko flags bana kar in-place marking), `rotate-layer-k-steps` (grid ki rings in place ghumaana) aur `count-negatives-sorted-grid` (ek aur grid walk jise kinaaron ka dhyaan rakhna hai).

Interview follow-ups:

- **Agar grid anant ho, aur sirf kuch lamps jal rahi hon to?** Sirf jalte cells ko hash set me rakho. Har raat sirf jalte cells aur unke padosiyon ke liye ginti karo, counts ke hash map ke saath.
- **Agar `t` `10^9` tak ho to?** Grid ki haalatein seemit hain, to wo dohraayega. Har raat ke baad har grid (ya uska hash) rakho; jab koi dohraaye, cycle ki length se aage koodo.
- **Agar kinaare ghoomne chahiye to?** Tab `(i + di + n) % n` sahi hai, aur wo alag problem hai. Pehle poochho.
- **Agar raat ke dauraan cells saade 0/1 hi rehne chahiye, yaani koi encoding allowed nahi?** Sirf 2 saved rows rakho: upar wali row ki purani copy aur abhi wali row ki purani copy. Ghar ko sirf rows `i - 1`, `i` aur `i + 1` chahiye; row `i + 1` abhi badli nahi hai, aur baaki 2 saved rows me hain. Isme `O(n · m)` ki jagah `O(m)` extra memory lagti hai.
- **Agar grid itna bada ho ki 2 copies na aayen, aur updates in place hone chahiye to?** Theek tabhi bit encoding chahiye; isme koi extra memory nahi lagti.

**Revision card:** bit 0 = aaj raat, bit 1 = kal; kate hue 3 × 3 square par cell ke bina `g & 1` se gino; `g |= new << 1`; poore grid ke baad `g >>= 1`; `O(n · m · t)` time, `O(1)` extra.

**Jab har cell ko ek hi pal me badalna ho, wo kabhi overwrite mat karo jo doosron ko abhi padhna hai: naye value ko uska apna bit do, aur use tabhi andar laao jab sab padh chuke hon.**
