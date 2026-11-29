## Samasya

**`n` ghar hain, number 1 se n tak. Ghar `i` har us ghar ko `a_i` mithaiyon ka ek dabba bhejta hai jiska number `i` ka multiple ho, apna ghar bhi shaamil. Har ghar `j` ke liye `b_j` print karo, yani use kul kitni mithai milti hai: un saare `i` ke `a_i` ka jod jo `j` ko divide karte hain.**

```
Input:
6
1 1 1 1 1 1

Output:
1 2 2 3 2 4
```

Har ghar 1 mithai bhejta hai, to ghar `j` ko apne har divisor se 1 mithai milti hai. Ghar 1 ka 1 divisor hai. Ghar 2, 3 aur 5 me har ek ke 2 hain (1 aur khud). Ghar 4 ke 3 hain (1, 2, 4). Ghar 6 ke 4 hain (1, 2, 3, 6).

## Samasya samjho

Turant hal par mat koodo. Pehle samasya dheere padho aur sawaal poochho. Yahan sabse zaroori sawaal hai "mere loops kitne kadam lenge?"

> **Note:** Interview me idea chunne se pehle size bolkar batao: "n 10^5 hai, to n^2 10^10 hai. Ye bahut dheema hai. Mujhe lagbhag n log n ya n √n chahiye."

Statement ko tod kar dekho:

- **Ghar `i` apne multiples ko bhejta hai.** Ye hain i, 2i, 3i, … jab tak wo zyada se zyada n hon.
- **Apna ghar bhi shaamil.** i ka pehla multiple khud i hai, kyunki i = 1 · i.
- **`b_j` wo hai jo ghar `j` ko milta hai.** Ghar i ghar j ko theek tab bhejta hai jab j i ka multiple ho, yani jab i j ko divide kare. To b_j, j ke saare divisors i ke a_i ka jod hai.
- **Sab print karo.** Hume b_1, b_2, …, b_n ek line me chahiye, spaces se alag.

Hal pata nahi, par dhaancha pata hai:

```
b[j] = sum of a[i] for every i that divides j,   for j = 1 .. n
```

### Input ke sawaal

- Kitne ghar? **1 se 10^5 tak.**
- Ek dabbe me kitni mithai? **0 se 10^4 tak.** Koi ghar kuch na bheje, ye bhi ho sakta hai.
- Kya ghar 1 khaas hai? **Haan.** 1 har number ko divide karta hai, isliye ghar 1 har ghar ko dabba bhejta hai, aur a_1 har b_j ka hissa hai.

### Output ke sawaal

- `b_j` kitna bada ho sakta hai? Ye zyada se zyada 10^4 guna j ke divisors ki ginti hai. 10^5 tak kisi number ke 128 se zyada divisors nahi hain. Jaise, 83160 ke theek 128 hain. To b_j ≤ 128 · 10^4 = 1280000. Ye 32-bit `int` me aaram se aata hai.
- Output kitna lamba hai? 10^5 tak numbers, har ek 7 digit tak. Use ek string me banao aur ek hi baar print karo.
- Kya koi total 0 ho sakta hai? **Haan.** Agar j ka har divisor 0 mithai bheje, to b_j = 0, aur hum 0 print karte hain.

To yahan khatra numbers ke size ka nahi hai. Khatra kadamon ki ginti ka hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote inputs haath se karte hain.

**Example 1:** `n = 6, a = 1 1 1 1 1 1` → `1 2 2 3 2 4`.

**Kyun ye example?** Har a_i 1 ho to b_j bas j ke divisors ginta hai. Ye samasya ka dhaancha bina kisi aur shor ke dikhata hai.

**Example 2:** `n = 5, a = 3 0 2 5 1` → `3 3 5 8 4`.

**Kyun ye example?** Values alag hain, aur unme ek 0 hai. Har total jaancho. b_1 = a_1 = 3. b_2 = a_1 + a_2 = 3 + 0 = 3. b_3 = a_1 + a_3 = 3 + 2 = 5. b_4 = a_1 + a_2 + a_4 = 3 + 0 + 5 = 8. b_5 = a_1 + a_5 = 3 + 1 = 4.

**Example 3:** `n = 8, a = 0 4 0 0 0 0 0 1` → `0 4 0 4 0 4 0 5`.

**Kyun ye example?** Sirf ghar 2 aur 8 kuch bhejte hain. Ghar 2 gharon 2, 4, 6 aur 8 tak pahunchta hai. Ghar 8 sirf khud tak. To har even ghar ko 4 milta hai, aur ghar 8 ko 4 + 1 = 5. Ye saaf dikhata hai ki dabba multiples ke paas jaata hai, divisors ke paas nahi.

**Example 4:** `n = 1, a = 7` → `7`.

**Kyun ye example?** Ye sabse chhota input hai. Ghar 1 sirf khud ko bhejta hai, to b_1 = a_1. Jo program bhool jaaye ki i i ko divide karta hai, wo yahan 0 print karta hai.

Observations:

- b_j me hamesha a_1 (kyunki 1 j ko divide karta hai) aur a_j (kyunki j j ko divide karta hai) shaamil hain.
- Prime j ke yahi do divisors hain, to b_j = a_1 + a_j.
- Ek hi tasveer ko do taraf se dekh sakte hain. Ghar j ki taraf se: "mujhe kaun bhejta hai?" Ye j ke divisors ki list hai. Ghar i ki taraf se: "main kisko bhejta hoon?" Ye i ke multiples ki list hai. Dono taraf se aakhri totals same hain, par kaam bahut alag.

### Brute force

Seedha tareeka hai har ghar j lo aur har chhote ghar se poochho ki kya wo j ko divide karta hai:

```
for j from 1 to n:
    b[j] = 0
    for i from 1 to j:
        if j % i == 0:
            b[j] = b[j] + a[i]
```

Ye saaf taur par sahi hai: ye har sambhav divisor jaanchta hai. Ab kadam gino. Ghar j ke liye andar wala loop j baar chalta hai. To kul 1 + 2 + … + n = n(n + 1) / 2. n = 10^5 par ye 5000050000 hai, lagbhag 5 · 10^9 jaanch, aur har jaanch me ek bhaag (`%`) hai, jo dheeme simple operations me se ek hai.

Lagbhag 10^9 simple kadam per second par ye C++ me kam se kam 5 second hai, aur bhaag ke saath shayad 10. Python me kai minute lagenge. Time limit 1 second hai. Tum ek chhota sudhaar try kar sakte ho: j ke alawa j ka koi divisor j / 2 se upar nahi hota, to andar wala loop j / 2 par ruk sakta hai aur phir a_j jod do. Isse kaam aadha hokar lagbhag 2.5 · 10^9 jaanch reh jaata hai, jo phir bhi bahut zyada hai. n^2 loop ko aadha karne se n^2 loop hi bachta hai.

To brute force sahi hai par bahut dheema. Phir bhi isse hum chhote tests par tez hal jaanchenge.

> **Note:** "Har pair (i, j) jahan i ≤ j" ek n^2 / 2 loop ki nishaani hai. Jab n 10^5 ho, to sirf ye pattern hi bata deta hai ki idea dheema hai, code likhne se pehle hi.

### Better: divisors up to √j

Ghar j ki taraf se ek purana speed-up hai. Divisors jodon me aate hain: agar i j ko divide kare, to j / i bhi karta hai, aur dono me se ek zyada se zyada √j hai. To hume i ko sirf 1 se √j tak jaanchna hai, aur har hit 2 divisors deta hai, i aur j / i.

Jaise, j = 36 lo. Hum i = 1, 2, 3, 4, 5, 6 jaanchte hain aur jode (1, 36), (2, 18), (3, 12), (4, 9) aur (6, 6) milte hain. 36 ki jagah 6 jaanch, aur saare 9 divisors mil jaate hain: 1, 2, 3, 4, 6, 9, 12, 18 aur 36. Aakhri joda dekho. 6 dono taraf hai, to use ek hi baar ginna hai.

Kul jaanch lagbhag √1 + √2 + … + √n hain, jo lagbhag (2/3) · n · √n hai. n = 10^5 par ye lagbhag 2.1 · 10^7. Ye C++ aur Java me aaram se pass hota hai.

Ek jaal hai. Jab j perfect square ho, jaise 9 = 3 · 3, to joda (3, 3) ek hi divisor do baar hai. Agar uske liye a[i] + a[j / i] jodo, to a_3 do baar gina jaata hai. **Lekin ye galat jawab deta hai!** Example 1 ko n = 9 tak badhao, to ye ghar 4 ke liye 4 aur ghar 9 ke liye 4 print karega, jabki sahi ginti 3 aur 3 hai. Jab i == j / i ho, to a[i] sirf ek baar jodna hai.

Ye idea yahan chal jaata hai, par sabse achha nahi. Ye har jaanch me bhaag karta hai, aur square check bhi chahiye. Chalo samasya ko palat kar dekhte hain.

### Optimal

Bhejne wale ki taraf se dekho. Ghar i ko pata hai uska dabba kahan jaata hai: i, 2i, 3i, aur aage. To hum bas un gharon par chalte hain aur wahan dabba rakh dete hain:

```
b = [0] * (n + 1)
for i from 1 to n:
    for j = i, 2i, 3i, ... while j <= n:
        b[j] = b[j] + a[i]
```

Chalo Example 2, a = 3 0 2 5 1, ghar dar ghar chalate hain:

- Ghar 1 gharon 1, 2, 3, 4, 5 ko 3 bhejta hai. Ab b = 3 3 3 3 3.
- Ghar 2 gharon 2 aur 4 ko 0 bhejta hai. Kuch nahi badalta.
- Ghar 3 ghar 3 ko 2 bhejta hai. Ab b_3 = 5.
- Ghar 4 ghar 4 ko 5 bhejta hai. Ab b_4 = 8.
- Ghar 5 ghar 5 ko 1 bhejta hai. Ab b_5 = 4.

Result `3 3 5 8 4` hai, pehle jaisa. Humne ek baar bhi "kya i j ko divide karta hai?" nahi poochha.

Na koi bhaag, na koi bekaar jaanch. Andar wale loop ka har kadam ek asli delivery hai: ye us ghar me dabba jodta hai jise wo milna chahiye. Aur har dabba jo pahunchna chahiye, theek ek baar pahunchta hai, kyunki har pair (i, j) jahan i j ko divide kare, theek ek baar aata hai, i ke loop me.

**Ye kitne kadam hain?** Ghar i multiples i, 2i, …, n tak bhejta hai. Ye ⌊n / i⌋ hain. To kul kadam:

```
n/1 + n/2 + n/3 + ... + n/n
```

(har term neeche round). Neeche round karne se har term chhota hi hota hai, isliye bina rounding wala jod upar ki seema hai. n = 10 par ye 10 + 5 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 1 = 27 kadam hain. Ise n = 10 par brute force ke 55 kadam se milao. n ke saath ye antar tezi se badhta hai.

Is number ko padhne ka ek achha tareeka hai. Har kadam ek pair (i, j) hai jahan i j ko divide karta hai. To yahi ginti d(1) + d(2) + … + d(n) bhi hai, jahan d(j) j ke divisors ki ginti hai. n = 6 par Example 1 deta hai 1 + 2 + 2 + 3 + 2 + 4 = 14, aur harmonic ginti 6 + 3 + 2 + 1 + 1 + 1 = 14 bhi. Same pairs ko 2 taraf se ginne par same total aata hai.

Jod se n bahar nikalo: ye zyada se zyada n · (1 + 1/2 + 1/3 + … + 1/n) hai. Bracket wale jod ko **harmonic sum**, H_n, kehte hain. Ye kitna bada hai? Ye log n ki tarah badhta hai, ise dekhne ke do tareeke hain.

**Proof 1: terms ke group banao.** Terms ko powers of two ke hisaab se group karo:

```
1
1/2 + 1/3                        <= 2 * (1/2) = 1
1/4 + 1/5 + 1/6 + 1/7            <= 4 * (1/4) = 1
1/8 + ... + 1/15                 <= 8 * (1/8) = 1
...
```

1/2^k se shuru hone wale group me 2^k terms hain, aur har ek zyada se zyada 1/2^k hai. To har group ka jod zyada se zyada 1 hai. n tak lagbhag log2(n) + 1 group hain. To H_n ≤ log2(n) + 1. n = 10^5 par ye lagbhag 17.6 hai.

**Proof 2: area se milao.** Curve y = 1/x banao. Har i ≥ 2 ke liye term 1/i ek box ka area hai jiski chaudai 1 aur oonchai 1/i hai, x = i − 1 aur x = i ke beech rakha hua. Curve us box ke upar hai, kyunki wahan 1/x ≥ 1/i. To box curve ke neeche fit hota hai, aur

```
1/2 + 1/3 + ... + 1/n  <=  area under 1/x from 1 to n  =  ln n
```

To H_n ≤ 1 + ln n. Ye seema zyada tight hai: n = 10^5 par ln n ≈ 11.5, to H_n ≤ 12.5. Asli value lagbhag 12.09 hai.

Dono tarah se kul kadam zyada se zyada n · (1 + ln n) hain. n = 10^5 par ye zyada se zyada lagbhag 1.25 · 10^6. Exact ginti 1166750 hai. Ye brute force se lagbhag 4000 guna kam kadam hain, aur √j tareeke se lagbhag 18 guna kam, aur koi bhaag nahi.

> **Note:** "i 1 se n tak, i ke har multiple ke liye" harmonic loop hai. Iska kharcha yaad rakho: lagbhag n ln n. Ye double loop dikhta hai, par lagbhag single loop jitna sasta hai.

Ab tez code me lalchane wala galat raasta. Ghar i ka dabba "i ke multiples" ko jaata hai. Bahut log multiples ko 2i, 3i, 4i, … samajhte hain aur andar wala loop j = 2i se shuru karte hain. **Lekin ye galat jawab deta hai!** Statement kehta hai ghar apne ghar ko bhi bhejta hai, aur i = 1 · i, i ka multiple hai. 2i se shuru karne par har b_j me a_j chhoot jaata hai. Example 1 par ye `1 2 2 3 2 4` ki jagah `0 1 1 2 1 3` print karta hai: har total 1 kam. Example 4 par 7 ki jagah 0 print karta hai. Ilaaj: andar wala loop j = i se shuru karo.

## Code likho

Agar examples aur kadamon ki ginti saaf hai, to code chhota hai. Pehle sanity checks:

- Kya andar wala loop **j = i se** shuru hota hai, 2i se nahi?
- Kya wo **i ke step** se chalta hai (`j += i`), 1 se nahi?
- Kya wo **j ≤ n** par rukta hai, taaki ghar n shaamil ho?
- Kya arrays ka size **n + 1** hai, taaki index n ho? Hum 1-based ghar lete hain.
- Kya type kaafi bada hai? b_j ≤ 1280000, to C++ aur Java me `int` theek hai.
- Kya input tez padha jaata hai aur output ek baar banta hai? Dono taraf 10^5 tak numbers hain. C++ me `ios::sync_with_stdio(false)` lo. Java me `StreamTokenizer` yahan theek hai, kyunki har number zyada se zyada 10^4 hai.

[[code-tabs]]

C++ aur Java code line by line same hai: do nested `for` loops, andar wale me `j += i`. Python me andar wala loop `range(i, n + 1, i)` hai, jo khud i ke step se chalta hai. JavaScript me saade numbers 1280000 se bahut aage tak exact hain, to `BigInt` nahi chahiye.

> **Note:** Lagbhag 1.2 · 10^6 kadam ka Python double loop limit ke andar aaram se chalta hai. Wahi Python code brute force ke saath, 5 · 10^9 kadam, ek ghante me bhi khatam nahi hoga. Bhasha se kahin zyada kadamon ki ginti matter karti hai.

## Jaancho aur seekho

Chalo code ko 5 gharon par chalate hain, a = 2 0 3 1 4, aur har dabbe ki delivery dekhte hain.

[[visual:multiples-dry-run]]

Ghar 1 saare 5 gharon ko deliver karta hai. Ghar 2, 2 aur 4 ko. Ghar 3, 4 aur 5 sirf khud ko. Ye 5 + 2 + 1 + 1 + 1 = 10 deliveries hain, n = 5 ka harmonic jod. Result `2 2 5 3 6` hai.

**Time complexity (samay):** harmonic loop ke liye O(n log n): zyada se zyada n · (1 + ln n) kadam, n = 10^5 par 1166750. √j tareeka O(n √n) hai, lagbhag 2.1 · 10^7 kadam. Brute force O(n^2) hai, lagbhag 5 · 10^9 kadam.

**Space complexity:** arrays `a` aur `b` ke liye O(n).

Dilchasp observations:

- **Sawaal palatne se kharcha badal gaya.** "Mujhe kaun divide karta hai?" poochhne me jaanch lagti hai. "Main kis tak pahunchta hoon?" poochhne me koi nahi.
- **Harmonic sum chhota hai.** 1 + 1/2 + … + 1/n ln n ki tarah badhta hai, to ek million terms ka jod bhi sirf lagbhag 14.4 hai.
- **Bade ghar kam kaam karte hain.** n / 2 se upar ka har ghar sirf khud ko bhejta hai. Zyadatar kaam pehle kuch ghar karte hain. n = 10^5 par sirf ghar 1 se 10 hi 1166750 me se lagbhag 2.9 · 10^5 deliveries karte hain, poore kaam ka ek chauthai.

Humne kaise test kiya:

- Brute force ne har chhota test jaancha, jisme all-ones inputs (divisor ginti) aur bahut zeros wale inputs bhi hain.
- n = 10^5 wale inputs O(n^2) loop ko pakadte hain.
- Har test 2i se shuru hone wale loop ko pakadta hai. 4 aur 9 jaise squares wale all-ones tests us √j tareeke ko pakadte hain jo square root do baar ginta hai.
- Sabse bade totals, jab har a_i 10^4 ho to gharon 83160 aur 98280 par 1280000, bhi test hote hain.

Aam galtiyan:

- Har pair (i, j) jaanchna: bahut dheema.
- Multiples 2i se shuru karna.
- √j tareeke me square root do baar ginna.
- Har number ko alag dheeme output call se print karna, ek string banane ki jagah.

Is chapter ke related sawaal: `growth-table-check` (alag-alag kadam ginti kitni tez badhti hai, us par ek aur nazar) aur `ticket-range-sums` (ek aur samasya jahan pehle kadam ginna hi tareeka tay karta hai).

Interview follow-ups:

- **Agar har ghar multiples ki jagah apne divisors ko bheje?** Tab b_i, i ke saare multiples j ke a_j ka jod hai. Wahi harmonic loop chalta hai: har i ke liye j = i, 2i, 3i, … par chalo aur a[j] ko b[i] me jodo. Kharcha wahi, lagbhag n ln n.
- **Agar sirf n tak har number ke divisors ki ginti chahiye?** Har a_i ko 1 kar do. Wahi Example 1 hai.
- **Agar n 10^7 hota?** Harmonic loop lagbhag 10^7 · 17 ≈ 1.7 · 10^8 kadam leta hai. C++ me ye abhi bhi theek hai, par ab arrays me 10^7 numbers hain, to memory matter karne lagti hai: do `int` arrays lagbhag 80 MB lete hain.
- **Agar b banane ke baad bahut saare sawaal hon "b_l + … + b_r kitna hai?"** b ke prefix sums ek baar O(n) me banao. Phir har sawaal ek ghatav hai. Harmonic loop sirf ek baar, shuru me, chalta hai.
- **Ye shape aur kahan dikhti hai?** Sieve of Eratosthenes me, jo har prime ke multiples kaat-ta hai. Wo n ln n se bhi sasta hai, kyunki wo sirf primes ke multiples par chalta hai.

**Revision card:** b_j = j ke divisors i ke a_i ka jod; bhejne walon se push karo: har i, j = i, 2i, … ≤ n ke liye b[j] += a[i]; kadam n/1 + … + n/n ≤ n(1 + ln n) ≈ 1.2 · 10^6; j = i se shuru, 2i se nahi.

**Har double loop n^2 nahi hota. Gino ki andar wala loop sach me kya karta hai, aur dheema idea tez ban sakta hai.**
