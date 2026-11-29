## Samasya

**Leh me Tashi ke paas 2 buttons wala ek purana calculator game hai. Screen par ek number `n` dikhta hai. Button `−1` use 1 ghata deta hai. Button `÷k` use `k` se divide karta hai, par ye sirf tab chalta hai jab `k` number ko poora divide kare. Tashi `t` rounds khelta hai (1 ≤ t ≤ 10^4), har ek apne `n` aur `k` ke saath (0 ≤ n ≤ 10^18, 2 ≤ k ≤ 10^18). Har round ke liye wo sabse kam presses chhaapo jo screen ko 0 tak le aayein.**

```text
Input:  4
        59 3
        10 10
        0 5
        7 2
Output: 8
        2
        0
        5
```

Is problem me ek saath 2 sabak hain. Pehla wahi multi-case dhaancha hai jo tum jaante ho: `t` padho, har round akela hal karo, aur har round ki ek line chhaapo. Doosra naya hai: jo niyam saaf lagta hai ("jab ho sake divide karo") uspar bharosa karne se pehle use jaanchna padta hai, aur use seedhe tareeke se maanna bahut dheema ho sakta hai. Hum dono ko kadam dar kadam theek karenge.

## Samasya samjho

**Input.** Line 1 me `t` hai. Phir `t` lines aati hain, har ek me 2 numbers `n k`. Starter khaali hai, isliye sab kuch tum khud padhoge.

Chalo pehle dhyaan wale sawaal poochhte hain.

- Kya `n` pehle se 0 ho sakta hai? **Haan.** Tab koi press nahi chahiye, aur jawab 0 hai.
- Kya `÷k` button tab dabaya ja sakta hai jab `k`, `n` ko divide na kare? **Nahi.** `n = 59` aur `k = 3` ke liye ye kuch nahi karta, kyunki 59, 3 ka multiple nahi hai.
- Kya `n = 0` kabhi divide hota hai? Isse fark nahi padta: screen par 0 aate hi hum ruk jaate hain.
- Kya `k`, `n` se bada ho sakta hai? **Haan.** Tab `k` kabhi `n` ko divide nahi karta (jab tak `n` 0 na ho), aur neeche jaane ka akela raasta baar baar `−1` hai: `n` presses.
- Jawab kitna bada ho sakta hai? `n = 10^18 − 1` aur `k = 10^18` ke saath jawab 10^18 − 1 hai. Iske liye 64 bits chahiye. `n` aur `k` ke liye bhi.

**Output.** `t` lines, har ek par ek number: us round ke sabse kam presses.

> **Note:** C aur C++ me `n`, `k` aur ginti ke liye `long long` use karo (C me `%lld` ke saath), Java me `long`, aur JavaScript me `BigInt`, kyunki numbers 2^53 se aage jaate hain.

## Hal tak pahuncho

Chhote numbers se shuru karo aur haath se buttons dabao.

**Udaharan 1:** `n = 59, k = 3` → `8`

Kyun ye example? Ye pehle sample ka pehla round hai, aur isme dono buttons kai baar chahiye. 59, 3 ka multiple nahi hai, to jab tak ho na jaaye `−1` dabao: 59, 58, 57. Ye 2 presses hain. Phir `÷3` se 19 aata hai (ab tak 3 presses). 19, 3 ka multiple nahi: ek baar `−1` dabao 18 tak, phir `÷3` se 6 (5 presses). 6, 3 ka multiple hai: `÷3` se 2 (6 presses). 2, 3 ka multiple nahi, aur neeche agla multiple 0 hai, to `−1` ke 2 aur presses (8 presses).

| Screen | Press | Ginti |
|---|---|---|
| 59 | `−1` 2 baar | 2 |
| 57 | `÷3` | 3 |
| 19 | `−1` 1 baar | 4 |
| 18 | `÷3` | 5 |
| 6 | `÷3` | 6 |
| 2 | `−1` 2 baar | 8 |

**Udaharan 2:** `n = 10, k = 10` → `2`

Kyun ye example? `k`, `n` ke barabar hai. Ek `÷10` se 1 aata hai, aur ek `−1` se 0. Ye yaad dilata hai ki division bhi ek press hai, aur use ginna zaroori hai.

**Udaharan 3:** `n = 0, k = 5` → `0`

Kyun ye example? Karne ko kuch nahi. Loop ek baar bhi nahi chalna chahiye, aur chhapa jawab 0 hai, khaali line nahi.

**Udaharan 4:** `n = 7, k = 2` → `5`

Kyun ye example? `k = 2` ke saath har odd number ko pehle ek `−1` chahiye. 7 → 6 → 3 → 2 → 1 → 0. Ye 5 presses hain: `−1` ke 3 aur `÷2` ke 2.

**Jo niyam humne maana.** Har udaharan me humne ek hi kaam kiya:

1. `−1` bilkul `n % k` baar dabao. Isse `n` apne neeche ya barabar wale sabse paas ke `k` ke multiple tak aa jaata hai.
2. Agar screen abhi 0 nahi hai, to `÷k` ek baar dabao.
3. Dohraao.

**Par kya ye hamesha sabse achha hai?** Do shak jaanchne layak hain.

*Shak 1: shayad paas wale multiple se aage aur ghatana chahiye?* Maan lo `m`, `k` ka multiple hai aur `m > 0`. Ek chunaav: abhi `÷k` dabao, `m / k` tak pahuncho, 1 press me. Doosra chunaav: `−1` `k` baar dabao agle multiple `m − k` tak, phir `÷k` se `m / k − 1` tak, `k + 1` presses me. Par `m / k` se `m / k − 1` tak ek hi `−1` se pahunch sakte hain. To pehla chunaav usi jagah 2 presses me pahunchta hai, aur `2 ≤ k + 1` kyunki `k ≥ 2`. Divide se pehle aur neeche jaana kabhi madad nahi karta.

*Shak 2: shayad kabhi divide hi na karein, bas 0 tak ghatayein?* Multiple `m > 0` se 0 tak ghatane me `m` presses lagte hain. Pehle divide karne me 1 press lagta hai aur `m / k` bachta hai, jo hamesha zyada se zyada `m / k` aur presses me khatam ho sakta hai. Kyunki `1 + m / k ≤ m` jab bhi `m ≥ 2` aur `k ≥ 2`, divide karna kabhi bura nahi. Case `m = 1` yahan ho hi nahi sakta, kyunki `k ≥ 2` ka 0 se upar wala multiple kam se kam 2 hota hai.

Aur paas wale multiple se pehle koi chunaav hai hi nahi: jab tak screen `k` ka multiple na ho, `÷k` kuch nahi karta, isliye tab tak `−1` dabana hi padta hai. Isse poora niyam har kadam par ya to majboori hai ya sabse achha. Is tarah ka niyam, "har baar sabse achha local chunaav karo", **greedy** niyam kehlata hai, aur humne abhi jaanch liya ki yahan ye safe hai.

> **Note:** "Greedy chalta hai" ek daava hai, sach nahi. Yahan humne ise 2 chhoti dalilon se jaancha: multiple se aage ghatana kabhi madad nahi karta, aur multiple par divide karna kabhi bura nahi. Hamesha aisi koi wajah dhoondho, ya niyam ko ek dheeme, pakke tareeke ke saamne test karo.

**Observations.**

- Loop ka har pass ya to round khatam karta hai ya `n` ko `k` se divide karta hai. Kam se kam 2 se divide karne par `n` kam se kam aadha hota hai, isliye `n ≤ 10^18` ke liye loop zyada se zyada lagbhag 60 baar chalta hai.
- Ginti saare remainders `n % k` ka jod hai, plus har division ka ek.
- Agar `k > n`, to pehla remainder khud `n` hai, aur loop turant jawab `n` ke saath khatam hota hai.

**Ek jawab kitna bada ho sakta hai?** Kabhi `n` se zyada nahi. Poora neeche tak `−1` dabana hamesha chalta hai aur `n` presses leta hai, aur upar wala niyam Shak 2 ke hisaab se usse kabhi bura nahi. To jawab zyada se zyada 10^18 hai, jo signed 64-bit number me aata hai (uski limit lagbhag 9.2 × 10^18 hai). Ginti `steps` me bina overflow ke safely joda ja sakta hai, bas wo shuru se 64-bit ho.

**Rounds ek doosre ko kyun nahi chhedte.** Har round ka apna `n` aur `k` hai, aur loop kaam karte hue `n` badalta hai. Round ke baad `n` 0 hai. Ye theek hai, kyunki agla round naya `n` padhta hai. Akeli value jo leak ho sakti hai wo `steps` hai, isliye use har round ki shuruaat me, rounds wale loop ke andar, 0 set karna zaroori hai.

### Brute force

Wahi niyam maano, par loop ke har round me ek button dabao.

```text
READ t
REPEAT t TIMES:
    READ n, k
    steps ← 0
    WHILE n > 0:
        IF n mod k = 0 THEN n ← n / k
        ELSE n ← n − 1
        steps ← steps + 1
    PRINT steps
```

Ye sahi hai, kyunki ye greedy niyam wale hi chunaav karta hai. Ye achha checker bhi hai, kyunki ye bilkul seedha hai: loop ka ek round, ek press.

Par loop ke rounds ki ginti khud jawab hai. `n = 10^18 − 1` aur `k = 10^18` ke liye ye 10^18 rounds hain. 10^9 rounds per second par bhi ye 30 saal se zyada hai. Dikkat `−1` presses hain: ek ke baad ek bahut saare ho sakte hain.

### Optimal

Ek hisse ke saare `−1` presses ek saath karo. Unki ginti bas `n % k` hai, to hum use ek hi kadam me ginti me jodte hain aur `n` se ghata dete hain.

```text
READ t
REPEAT t TIMES:
    READ n, k            (all 64-bit)
    steps ← 0
    WHILE n > 0:
        r ← n mod k
        steps ← steps + r
        n ← n − r
        IF n > 0 THEN
            n ← n / k
            steps ← steps + 1
    PRINT steps
```

Ab loop ka har round `−1` presses ka ek poora hissa aur ek `÷k` sambhalta hai. Har case me zyada se zyada lagbhag 60 rounds hain.

**Ek galat mod: har round me ek press.** Ye upar wala brute force hai, aur galti se likhna aasan hai. Chhote tests par ye pass ho jaata hai. `999999999999999999 1000000000000000000` jaise round par ye lagbhag 10^18 baar chalta hai aur **Time limit exceeded** milta hai. Ilaaj tez computer nahi; `n % k` ko ek kadam me jodna hai.

**Ek aur galat mod: division ginna bhool jaana.** `n /= k` ke baad `steps += 1` bhoolna aasan hai. Tab sirf `−1` presses gine jaate hain. `10 10` ke liye jawab 2 ki jagah 1 aata hai.

**Teesra galat mod: saare rounds ki ek ginti.** Agar `steps = 0` ek baar, rounds wale loop ke upar, likha gaya, to round 2 round 1 ke jawab se shuru hota hai. Pehle sample par ye 8, 2, 0, 5 ki jagah 8, 10, 10, 15 chhaapta hai.

> **Note:** Divide se pehle `if (n > 0)` wala check maayne rakhta hai. Jab `n % k`, `n` ko 0 tak le aata hai, hum khatam hain, aur 0 par `÷k` dabana bekaar ka ek press jodega.

## Code likho

Submit karne se pehle ye list dekho.

- Kya tum `t` padhte ho, phir har round ke bilkul 2 numbers?
- Kya `n`, `k` aur `steps` 64-bit hain?
- Kya `steps = 0` rounds wale loop ke andar set hota hai?
- Kya tum `n % k` ek kadam me jodte ho, single `−1` presses ke loop ki jagah?
- Kya tum `÷k` press ko `steps += 1` se ginte ho?
- Kya tum ghatane ke baad sirf `n > 0` hone par divide karte ho?
- Kya `n = 0` par 0 chhapta hai?
- C me kya tum `%lld` use karte ho; JavaScript me `BigInt`?

**`if (n % k == 0)` ki jagah `if (n > 0)` kyun?** `n -= r` ke baad screen hamesha `k` ka multiple hoti hai, isliye `n % k == 0` hamesha true hoga, tab bhi jab `n` 0 ho. Bacha hua akela sawaal ye hai ki kya hum khatam ho chuke. Yahi `n > 0` poochhta hai.

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:steps-zero-dry-run]]

| Round | n, k | Loop passes (har pass ke baad n) | Steps |
|---|---|---|---|
| 1 | 59, 3 | 19, 6, 2, 0 | 2 + 1, phir 1 + 1, phir 0 + 1, phir 2 = 8 |
| 2 | 10, 10 | 1, 0 | 0 + 1, phir 1 = 2 |
| 3 | 0, 5 | koi nahi | 0 |
| 4 | 7, 2 | 3, 1, 0 | 1 + 1, phir 1 + 1, phir 1 = 5 |

Round 1 ka teesra pass dekho: `n = 6`, `6 % 3 = 0`, to kuch nahi ghatta aur hum seedhe divide karte hain. Niyam multiple ko bhi utni hi achhi tarah sambhalta hai jitna non-multiple ko.

Ab doosre sample ke 2 rounds:

- `1000000000000000000 10`: screen par 1 aane tak har remainder 0 hai. Ye 18 divisions hain, aur phir `−1` ka 1 press, to 19 presses.
- `1000000000000000000 999999999999999999`: `n % k = 1`, to 1 press ise 999999999999999999 tak laata hai. Phir `÷k` se 1, aur ek aur `−1` se 0. Ye 3 presses hain.

**Humne kaise jaancha.** Brute force ek baar me ek button dabata hai, isliye ye dheema hai par galat hona bahut mushkil hai. Humne use tez code ke saamne kai random rounds par chalaya, jinke jawab itne chhote the ki brute force khatam ho sake. Dono hamesha milte hain.

**Time complexity (samay) kya hai?** Loop ka har pass ya to round khatam karta hai ya `n` ko `k ≥ 2` se divide karta hai. To har round me zyada se zyada lagbhag log₂(10^18) + 1, yaani lagbhag 61, passes hain. Kul O(t × log_k n) hai, 10^4 rounds ke liye zyada se zyada lagbhag 6 × 10^5 passes. Brute force har round O(answer) hai, jo 10^18 ho sakta hai.

**Space complexity kya hai?** O(1): sirf abhi ke round ke `n`, `k`, `r` aur `steps`.

**Dilchasp observations.**

- Jawab `n` ko base `k` me likhne par uske digits ka jod hai, plus digits ki ginti minus 1. Base 3 me 59 ke digits 2, 0, 1, 2 hain, jinka jod 5 hai, aur 4 digits hain, to 5 + 3 = 8.
- Jab `k = 10`, jawab `n` ka digit sum plus (digits ki ginti − 1) hai. 1000 ke liye ye 1 + 3 = 4 hai.
- `k` jitna bada, loop utne kam passes karta hai, par har remainder utna bada ho sakta hai. Isiliye `n % k` ko ek saath jodna bade `k` ke liye sabse zyada maayne rakhta hai.

**Aam galtiyan.**

- `−1` ek ek karke dabana, jo bade remainders ke liye bahut dheema hai.
- Division press ginna bhool jaana.
- `steps` ko saare rounds se pehle ek baar banana.
- `n`, `k` ya `steps` ko `int` me rakhna.
- `n` pehle se 0 hone par divide karna, jo ek press zyada jod deta hai.

> **Note:** Jaldi self-test ke liye ek round try karo jahan `k > n` (jawab `n` hona chahiye), ek round jahan `n`, `k` ki power hai (jawab power plus 1 hai), aur `n = 0`.

**Related problems.** `halve-to-one` bhi ginta hai ki ek number kitni baar divide ho sakta hai. `t-cases-cheapest-total` ek aur multi-case problem hai jahan ek chhota niyam pehle chhote cases par jaancha jaata hai. `t-cases-reverse-each` digit dar digit kaam karta hai, jo isi idea ka base 10 hai.

**Interview follow-up.** Agar game me ek `+1` button bhi hota? Tab `k` ke agle multiple tak **upar** jaana sasta pad sakta hai, jaise jab `n % k`, `k` ke paas ho. Har kadam par tum multiple tak pahunchne ke 2 tareeke milaate. Isme zyada savdhaani chahiye, aur dheema checker aur bhi kaam ka ho jaata hai.

**Har round me naya 64-bit `steps = 0` shuru karo, `n % k` presses ek kadam me jodo, har `÷k` ko 1 press gino, aur `n` ke 0 hone par ruk jao.**
