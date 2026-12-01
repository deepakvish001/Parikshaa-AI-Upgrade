## Samasya

**`n` bachchon ke stars diye hain, aur 1 din me theek 1 bachche ko chhod kar baaki har bachche ko 1 star milta hai. Sabse kam kitne din baad sab bachchon ke paas barabar stars honge, aur wo aakhri ginti kya hogi, ye print karo.**

```
Input:
3
2 5 3

Output:
4 6
```

Bachchon ke paas 2, 5 aur 3 stars hain. 4 din baad, har din sahi bachche ko chhodne par, teeno 3 bachchon ke paas 6 stars hain. 3 ya usse kam din wala koi plan kaam nahi karta.

## Samasya samjho

Ye chapter sochne ke ek tareeke ke baare me hai, 1 trick ke baare me nahi. Mathematician George Polya ne ise 4 steps me likha: problem ko **samjho**, ek **plan** banao, plan ko code me **chalao**, aur **peeche mud kar** jaancho. Hum 4 steps ko order me follow karenge, aur har step tak pahunchte hi uska naam lenge. Step 1 hai samajhna.

Task ko apne shabdon me dobara kehte hain. Kavya ma'am ki class me `n` bachche hain. Bachche `i` ke paas `a_i` stars hain. Har din wo 1 bachche ko chunti hain (prayer leader) aur baaki har bachche ko 1 star deti hain. Wo kisi bhi din kisi bhi bachche ko chun sakti hain, wahi bachcha dobara bhi. Humein sabse chhoti din ki ginti nikaalni hai jiske baad har bachche ke paas barabar stars hon, aur batana hai ki wo ginti kya hai.

Statement ko tod kar dekho:

- **Har din `n - 1` ginti badalta hai.** 1 ko chhod kar har bachche ko theek 1 star milta hai. Koi bhi kabhi star nahi khota.
- **Kise chhodna hai, hum chunte hain.** Har din ka ek hi faisla hai: kaunsa bachcha chhoota.
- **2 numbers nikalte hain.** Dinon ki ginti, aur wo ginti jo aakhir me har bachche ke paas hai.
- **0 din allowed hai.** Agar saari ginti pehle se barabar hai, to jawab `0` din aur wahi ginti hai.

Ab limits padho. Ye wo hissa hai jo log chhod dete hain, aur aadhe bugs yahin rehte hain.

- `n` 80000 tak hai. To hum har bachche ko kuch baar dekh sakte hain, par har jodi ko baar baar compare nahi kar sakte.
- Har `a_i` 1 se 10^9 tak hai. 1 value 32-bit `int` me aa jaati hai (2147483647 tak).
- Saari ginti ka total 80000 · 10^9 = 8·10^13 tak ja sakta hai. Ye `int` me nahi aata. Isliye total, din aur aakhri ginti ko 64-bit type chahiye: C++ me `long long`, Java me `long`.
- Din bahut zyaada ho sakte hain. Agar 1 bachche ke paas 1 star hai aur baakiyon ke paas 10^9, to hum dekhenge ki jawab lagbhag 8·10^13 din hai. Jo plan din ek ek karke chalata hai, wo shuru hone se pehle hi khatam hai.

Output ke sawaal:

- Kitni lines? **2 numbers wali 1 line:** din aur aakhri ginti, beech me 1 space.
- Kya aakhri ginti har shuruaati ginti se badi ho sakti hai? Ye maan kar mat chalo ki nahi ho sakti. Step 2 me hum aisa case dekhenge, isliye aakhri ginti ek asli doosra jawab hai, sirf purana maximum nahi.

> **Note:** Limits padhna samajhne ka hissa hai, koi extra kaam nahi. Yahan limits kisi bhi idea se pehle 2 baatein bata deti hain: jawab ko 64 bits chahiye, aur hum din simulate nahi kar sakte.

Hal pata nahi, par dhaancha pata hai:

```
read n and the counts -> find a few summary numbers -> print days and final count
```

## Hal tak pahuncho

Step 2 hai plan. Polya ki salaah: chhote cases haath se hal karo, edge cases dhoondho, ek slow tareeka likho jis par bharosa ho, aur phir wo observation dhoondho jo use tez bana de.

**Example 1:** `2 5 3` → `4 6`.

**Kyun ye example?** Ye pehla sample hai, itna chhota ki haath se khel sako. Chalo khelte hain. Jis bachche ke paas sabse zyaada stars hain, use badhna nahi chahiye, to har din sabse zyaada stars wale ek bachche ko chhodo:

```
start:            2 5 3
day 1, skip the 5: 3 5 4
day 2, skip the 5: 4 5 5
day 3, skip a 5:   5 5 6
day 4, skip the 6: 6 6 6
```

4 din, aur aakhri ginti 6 hai.

**Example 2:** `3 7` → `4 7`.

**Kyun ye example?** Sirf 2 bachchon ke saath, har din 1 bachcha badhta hai aur doosra nahi. Chhote bachche ko bas pakadna hai: 7 - 3 = 4 din, aur aakhri ginti 7 hai, purana maximum. Ye wo case hai jahan "sab top tak pahunchte hain" sach hai. Ise yaad rakho: ye aage ka jaal hai.

**Example 3:** `5 5 1` → `8 9`.

**Kyun ye example?** Sirf 1 bachcha peeche hai, 4 stars se. Pehla andaaza hai "4 din". Par teesre bachche ko badhane ke liye humein baaki 2 me se ek ko chhodna padta hai, aur doosra bhi badh jaata hai. Khel kar dekho: bachcha 1 ko chhodo, phir bachcha 2, phir bachcha 1, aise hi:

```
start: 5 5 1
day 1: 5 6 2
day 2: 6 6 3
day 3: 6 7 4
day 4: 7 7 5
day 5: 7 8 6
day 6: 8 8 7
day 7: 8 9 8
day 8: 9 9 9
```

8 din, aakhri ginti 9. Aakhri ginti har shuruaati ginti se upar hai. To jawab "top tak ka gap" nahi hai.

Ab edge cases. Polya kehte hain inhe code se pehle list karo, galat jawab ke baad nahi:

- `n = 1`. Koi bhi din kisi ko star nahi deta. Class pehle se barabar hai: `0` din.
- Saari ginti pehle se barabar: `0` din, aur aakhri ginti wahi value.
- Sabse chhoti ginti kai baar aati hai, jaise `4 4 9` me.
- Sirf 1 bachcha peeche hai (Example 3), ya sirf 1 bachcha aage hai.
- Bahut badi ginti: `1000000000 1000000000 1000000000 7`. Total 3000000007 hai, pehle hi 2147483647 se upar.

### Brute force

Chalo pehle kuch aisa likhte hain jis par pakka bharosa ho, seedha rules se, bina chaalaaki ke.

Maan lo `k` din baad har bachche ke paas `F` stars hain, aur bachcha `i` ko `d_i` baar chhoda gaya. Bachche `i` ko har us din star mila jab wo nahi chhoota, to use `k - d_i` stars mile, aur

```
a_i + k - d_i = F,  so  d_i = a_i + k - F
```

In numbers wala plan tabhi exist karta hai jab har `d_i` kam se kam 0 ho (koi negative baar nahi chhoot sakta) aur saare `d_i` milkar `k` hon (har din theek 1 bachcha chhoota hai). Dinon ka order maayne nahi rakhta.

To brute force `k = 0, 1, 2, ...` try karta hai aur, har `k` ke liye, har aakhri ginti `F` ko `max(a)` se `max(a) + k` tak. Jo pehli jodi 2 checks paas kare, wahi jawab hai.

```
for k = 0, 1, 2, ...:
    for F = max(a) .. max(a) + k:
        d_i = a_i + k - F for every i
        if every d_i >= 0 and sum of d_i == k:
            print k, F and stop
```

Ye saaf taur par sahi hai: ye plan ki exact shartein `k` ke order me check karta hai. Ye saaf taur par slow bhi hai. Jawab `k` 8·10^13 tak ho sakta hai, aur har `k` par `O(n · k)` kaam lagta hai. Ise hum sirf step 4 me tiny tests ke checker ki tarah rakhte hain.

### Optimal

Ab observation. Dobara dekho ki 1 din kya karta hai. 1 ko chhod kar har bachcha 1 se badhta hai. Poochho: bachchon ke beech ke *fark* ka kya hota hai? Agar 2 bachchon dono ko star mila, unka fark wahi rehta hai. Agar unme se 1 chhoota, to chhoota hua bachcha doosre se theek 1 peeche ho jaata hai.

To, jahan tak fark ki baat hai, "bachche `j` ko chhod kar sabko 1 star do" bilkul "bachche `j` se 1 star le lo" jaisa hai. Aur sabko barabar karna sirf fark par depend karta hai.

Isse problem aasaan ban jaati hai: **har din 1 bachche se 1 star lo. Kitne din me sab barabar honge?** Star lene se ginti sirf neeche ja sakti hai. Sabse chhote bachche ko neeche karna kaam ka nahi, kyunki tab baaki sabko aur bhi neeche aana padega. To har bachche ko sabse chhoti ginti `low` tak aana hai. Bachche `i` ko `a_i - low` din chahiye, aur total hai

```
days = (a_1 - low) + (a_2 - low) + ... + (a_n - low) = total - n * low
```

Chalo brute force ke `d_i` se ise prove karte hain, taaki hum kisi tasveer par bharosa na karein. Hum jaante hain ki har `i` ke liye `d_i = a_i + k - F ≥ 0`. `B = F - k` likho. Tab `d_i = a_i - B ≥ 0` ka matlab hai har bachche ke liye `B ≤ a_i`, to `B ≤ low`. Din hain

```
k = d_1 + ... + d_n = total - n * B ≥ total - n * low
```

To koi bhi plan `total - n * low` se chhota nahi. Aur `B = low` ek asli plan deta hai: bachche `i` ko theek `a_i - low` baar chhodo, kisi bhi order me. Har `d_i ≥ 0` hai aur wo milkar `k` hain. To sabse kam din theek `total - n * low` hain.

Aakhri ginti `F = B + k = low + days` hai. Example 1 par: total 10, `low = 2`, `days = 10 - 3 · 2 = 4`, aakhri `2 + 4 = 6`. Example 3 par: total 11, `low = 1`, `days = 11 - 3 = 8`, aakhri `9`. Dono humare haath wale khel se milte hain.

Algorithm 1 pass hai: ginti jodo aur sabse chhoti yaad rakho. Ye `O(n)` hai.

> **Note:** Observation ek sawaal se aaya, kismat se nahi: "1 move *fark* ke saath kya karta hai?" Jab ek move lagbhag sab kuch badal de, to dekho ki wo kya *nahi* badalta, ya kya sirf 1 jagah badalta hai.

**Galat mod 1: maximum ko nishana banao.** Bahut log "jod kar sabko barabar karo" dekh kar sochte hain: "koi star nahi khota, to sabko top ginti `high` tak pahunchna hai. Bachchon me `n · high - total` stars kam hain." **Lekin ye galat jawab deta hai!** Example 1 par ye `5 5` print karta hai. Jaancho: 5 par khatam karne ke liye 5 wale bachche ko saare 5 din chhodna padega. Par 3 wale bachche ko bhi unme se 3 din chhodna padega, aur har din sirf 1 bachcha chhoot-ta hai. Iske liye 5 din me 8 skips chahiye: namumkin. Top bachcha jama hua nahi hai. Har din sirf 1 bachcha ruka rehta hai, isliye nishana upar khisakta rehta hai. Example 2 (2 bachche) hi wo case hai jahan ye andaaza sahi nikalta hai, isliye ye sahi lagta hai.

**Galat mod 2: din khelo.** Ek aur plan simulate karna hai: har din sabse zyaada stars wale ek bachche ko chhodo aur baakiyon me 1 jodo, jab tak sab barabar na hon. Example 1 ka humara haath wala khel bilkul yahi tha, aur ye sahi jawab deta hai. Par har din maximum dhoondhne aur stars jodne me `O(n)` lagta hai, aur lagbhag 8·10^13 din ho sakte hain. 10^9 simple steps per second par bhi, ye 1 test ke liye lagbhag 200 saal ki computing hai. Tests me ek class hai jisme 1 bachcha 1 star par hai aur 79999 bachche 10^9 ke paas, aur ye program time se bahar ho jaata hai.

**Galat mod 3: sab kuch `int` me.** Har ginti `int` me aati hai, isliye total bhi `int` me rakhne ka mann karta hai. Teesre sample par total 3·10^9 + 7 hai. Java me `int` addition chupchaap wrap ho jaata hai, aur program `-1294967317 -1294967310` print karta hai. C++ me signed overflow undefined behaviour hai: humari machine par ye bhi wrap hua, par compiler ko kuch bhi karne ki chhoot hai.

**C++.** `long long total` aur `long long low` lo. `total - n * low` me `n` ek `int` hai, par `low` ek `long long` hai, to product 64 bits me banta hai. Phir bhi `(long long)n * low` likhna achchi aadat hai, taaki agle padhne wale ko check na karna pade.

**Java.** `long total` aur `long low` lo, `BufferedReader` aur `StringTokenizer` se padho. `(long) n * low` likho. 80000 numbers ke liye kabhi `Scanner` mat lo: wo kai guna slow hai.

**Python.** Integers kabhi overflow nahi hote, to sirf tez input ka dhyaan rakhna hai: sab kuch `sys.stdin.buffer.read().split()` se padho.

**JavaScript.** Yahan jawab 2^53 se neeche rehta hai, to saada `number` bhi exact hota. Humara reference phir bhi `BigInt` use karta hai, taaki kisi ko is par behas na karni pade.

## Code likho

Step 3 hai plan ko chalana. Pehle plan ko saade pseudocode me likho. Agar pseudocode saaf hai, to code bas uska anuvaad hai.

```
read n
total = 0, low = the first count
for each count x:
    if x < low: low = x
    total = total + x
days  = total - n * low
final = low + days
print days and final
```

Type karne se pehle sanity checks:

- Kya `total`, `low`, `days` aur aakhri ginti 64-bit hain?
- Kya `low` ek asli ginti se (ya bahut badi value se) shuru hota hai, 0 se nahi? 0 se shuru karne par har input ke liye `low = 0` ho jaayega.
- Kya `n = 1` sambhala gaya? Tab `total = low`, to bina special case ke `days = 0`.
- Kya jawab 1 line me print hota hai, 2 numbers ke beech 1 space ke saath?

[[code-tabs]]

C++ code har ginti ko `long long` me padhta hai, chalta hua total aur sabse chhoti ginti rakhta hai, aur jawab ki string ek baar banata hai. Java code `long` aur `StringBuilder` ke saath yahi karta hai. Python code me logic ki wahi 4 lines hain. Yahan koi helper function nahi hai kyunki poora idea 1 loop hai; lambi problems me plan ke har step ko apna chhota function do.

## Jaancho aur seekho

Step 4 hai peeche mud kar dekhna. Polya ka sawaal: "kya tum result check kar sakte ho?" Hum 3 tareekon se check karte hain: samples, step 2 ke edge cases, aur brute force ke khilaaf ek stress test.

Pehle code ko ek chhoti class par chalta dekhte hain: `5` bachche, `6 4 9 4 7` stars ke saath.

[[visual:stars-dry-run]]

Bachcha 1 ke 6 stars aate hain: total 6 aur ab tak sabse chhoti 6. Bachche 2 ke paas 4 hain: total 10 aur sabse chhoti 4 ban jaati hai. Bachcha 3 9 jodta hai: total 19. Bachche 4 ke paas phir 4 hain: sabse chhoti 4 hi rehti hai (test `<` hai, aur barabar ginti kuch nahi badalti), total 23. Bachcha 5 7 jodta hai: total 30. Phir `days = 30 - 5 · 4 = 10` aur aakhri ginti `4 + 10 = 14` hai.

Step 2 ke edge cases, haath se:

- `1` bachcha `7` stars ke saath: total 7, `low = 7`, din `7 - 7 = 0`, aakhri 7. Sahi.
- `4 4 9`: total 17, `low = 4`, din `17 - 12 = 5`, aakhri 9. Sirf bachcha 3 hi chhoot-ta hai, 5 baar, aur baaki 2 4 se 9 tak chadhte hain.
- Bada sample: total 3000000007, `low = 7`, din `3000000007 - 28 = 2999999979`, aakhri `2999999986`.

Ab stress test. Is chapter ki sabse kaam ki aadat yahi hai. Bahut saare tiny random tests banao, har ek par brute force aur tez solution chalao, aur pehle fark par ruk jao:

```
for i in $(seq 1 500); do
  echo "$i 6 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Tests tiny hain (zyaada se zyaada 9 bachche, ginti 12 tak) taaki slow brute force khatam ho jaaye, aur taaki fail hone wala test itna chhota ho ki haath se khela ja sake. Humara solution unme se 500 me paas hua. Jab humne "maximum ko nishana" wala version isi loop me chalaya, to wo pehle hi seed par fail hua.

> **Note:** Stress test tabhi kuch saabit karta hai jab brute force sach me alag ho. Humara brute formula kabhi use nahi karta: wo har `k` ke liye order me plan ki definition (`d_i ≥ 0`, sum barabar `k`) check karta hai. Agar dono programs ka galat idea ek hi hota, to dono maan jaate aur stress test chup rehta.

**Time complexity:** O(n). Ginti par 1 pass.

**Space complexity:** Input ke alawa O(1). Hum 2 numbers rakhte hain, poori list nahi.

Dilchasp baatein:

- **Values nahi, fark dekho.** Jo move `n - 1` bachchon me jodta hai, wo andar se dekhne par 1 bachche se ghataane wala move hai.
- **Neeche ki seema aur usse milta plan, milkar proof hain.** Humne dikhaya ki koi plan `total - n · low` ko nahi harata, aur phir ek plan diya jo wahan pahunchta hai.
- **Aakhri ginti purana maximum nahi hai.** `5 5 1` me ye 9 hai, har shuruaati ginti se upar.

Humne ise kaise test kiya:

- Brute force ne har chhota test check kiya.
- 10^9 ke paas ginti aur 80000 tak `n` wale tests `int` total ko pakadte hain.
- Jin tests me 1 bachche ke paas 1 star hai aur baaki 10^9 ke paas, unme jawab 8·10^13 ke paas hota hai aur koi bhi simulation ruk jaata hai.
- Jin tests me sabse chhoti ginti kai baar aati hai, wo check karte hain ki `low` sahi mila.

Aam galtiyan:

- Maximum ko nishana banana: `n · high - total`.
- Total ya din ko `int` me rakhna.
- `low` ko pehli ginti ki jagah 0 se shuru karna.
- Din simulate karna, chahe kise chhodna hai ye chaalaaki se chuno.

Is chapter ki related problems: `handshake-count` (har jodi list karne ki jagah formula se gino) aur `chocolate-break-count` (1 move tukdon ki ginti hamesha theek 1 se badalta hai).

Interview follow-ups:

- **Agar koi din iske bajaay theek 1 bachche se 1 star le le to?** Ye wahi problem hai jisme humne is problem ko badla. Din wahi hain, `total - n * low`, aur aakhri ginti khud `low` hai.
- **Agar ginti 10^18 tak ja sake to?** Tab total 8·10^22 tak ja sakta hai, 64-bit range se aage. Total ke liye C++ me `__int128` ya Java me `BigInteger` lo; Python me kuch badalna nahi.
- **Agar koi din sabko star de sake (koi nahi chhoota) to?** Wo din koi fark nahi badalta, to kabhi madad nahi karta. Jawab wahi rehta hai.
- **Agar humein plan print karna ho to?** Bachche `i` ko theek `a_i - low` baar chhodo, kisi bhi order me. Ye `days` lines hain, to sirf chhote jawabon ke liye.

**Revision card:** fark ke hisaab se, 1 ko chhod kar sab me 1 jodna us element se 1 ghataana hai. Sab minimum tak neeche aate hain: din = total − n · min, aakhri = min + din. Total 64 bits me rakho.

**Jab ek move lagbhag sab kuch chhue, to dekho ki wo baaki ke mukaable kya badalta hai: yahan, 1 bachche se 1 star.**
