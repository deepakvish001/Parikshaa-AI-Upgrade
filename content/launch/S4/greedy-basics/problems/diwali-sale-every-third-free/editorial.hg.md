## Samasya

**`n` items ke daam `p[1..n]` hain. Unhe zyada se zyada 3 items ke bills me baanto; theek 3 wale bill me sabse sasta item free hai. Dene wala sabse kam total print karo.**

```
Input:
7
300 150 500 200 450 100 250

Output:
1500
```

Sabse mehnge pehle daam `500 450 300 250 200 150 100` hain. Unhe `500 450 300`, `250 200 150` aur `100` ke bills me rakho. Free items 300 aur 150 hain, to Meena `1950 - 450 = 1500` deti hai.

## Samasya samjho

Turant code par mat koodo. Offer ke 3 chhote niyam hain, aur har ek matter karta hai.

- **Sirf theek 3 items wala bill kuch free deta hai.** 1 ya 2 items wala bill poora diya jaata hai.
- **Free item apne 3 me sabse sasta hai.** Tum kisi mehnge ko free nahi chun sakte.
- **Bills Meena chunti hai.** Koi bhi item kisi bhi items ke saath ja sakta hai; tokri ka order matter nahi karta.

To Meena jo total deti hai wo hai "saare daamon ka jod" minus "free items ka jod". Saare daamon ka jod fixed hai. **Sabse kam dena matlab free items ko sabse keemti banana.** Asli sawaal yahi hai: kaunse items free ho sakte hain, aur wo kitne mehnge ho sakte hain?

`n` items ke saath zyada se zyada `n / 3` (neeche round) bills 3 wale ho sakte hain, to utne hi free items. 3 wale kam bills use karna kabhi madad nahi karta: free item total ko sirf kam kar sakta hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read p -> choose bills of 3 so the free items are as dear as possible -> print sum(p) - sum(free)
```

### Input ke baare me sawaal

- Kitne items? **1 se 2 · 10^5 tak.**
- Daam kitna bada? **1 se 10^9 rupees tak.**
- Kya daam repeat ho sakte hain? **Haan.** Agar 3 wale bill ke 2 items ka sabse kam daam barabar ho, to theek 1 free hai; dono tarah total wahi hai.
- Total kitna bada ho sakta hai? **`2 · 10^5 · 10^9 = 2 · 10^14` tak.** Iske liye C++ me `long long` aur Java me `long` chahiye. 10^9 ke sirf 3 items bhi dene ke liye 2 · 10^9 banate hain, jo `int` se zyada hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Har bantwaara ek total deta hai; hum sabse kam print karte hain.
- Kya kai bantwaare sabse kam total de sakte hain? **Haan,** jaise jab daam tie hon. Par hum sirf total print karte hain, jo 1 number hai.
- 1 ya 2 items ke saath? **Kuch free nahi;** jod print karo.

> **Note:** Yahan "jo dete ho use kam karo" wahi hai jo "jo free milta hai use zyada karo", kyunki saare daamon ka jod tumhare chunaav par nirbhar nahi. Goal ko aise dobara likhna aksar greedy chunaav ko dekhna aasaan bana deta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `300 150 500 200 450 100 250` → `1500`.

**Kyun ye example?** Tokri me daam mile jule hain, aur `n = 7` 3 wale 2 bills ke baad 1 item akela chhodta hai. Sort aur group karna haath se check karna aasaan hai.

**Example 2:** `10 20 30 40` → `80`.

**Kyun ye example?** Sirf 3 wale 1 bill ki jagah hai. Sawaal ye hai ki kaunse 3 items usme jaate hain. Lalchaane wala jawab, 3 sabse saste, yahan galat hai.

**Example 3:** `999 1` → `1000`.

**Kyun ye example?** 3 wala koi bill mumkin nahi. Jo hal phir bhi kuch free karta hai, ya list ke ant ke aage padhta hai, wo yahan pakda jaata hai.

Chalo Example 2 se shuru karte hain aur 3 wale 1 bill ka har chunaav haath se aazmaate hain:

- Bill `10 20 30`, aur `40` akela: 10 free. 90 do.
- Bill `10 20 40`, aur `30` akela: 10 free. 90 do.
- Bill `10 30 40`, aur `20` akela: 10 free. 90 do.
- Bill `20 30 40`, aur `10` akela: 20 free. 80 do.

Sabse accha 80 hai: **3 sabse mehnge** items ko saath rakho aur sabse saste ko akela chhodo. Jaise hi 10 bill me aata hai, wahi free hota hai, aur 10 sabse bura free item hai jo hume mil sakta hai.

Observations:

- **Bill ka free item uska sabse sasta hai.** To 3 wale bill me sasta item free slot apne upar "kharch" kar deta hai.
- **Free item ko mehnga banane ke liye uske 2 bill-saathi kam se kam utne mehnge hone chahiye.** Free 300 ko apne paas kam se kam 300 ke 2 items chahiye.
- **Sabse mehnga item kabhi free nahi ho sakta** (jab tak tie na ho): uske paas baithne ko usse mehnga kuch nahi.
- **1 ya 2 items ka bacha hissa poora diya jaata hai,** to wo sabse saste items hone chahiye, jo free karne layak sabse kam hain.

### Lalchaane wala galat greedy

Lesson ne kaha tha: greedy par bharosa karne se pehle counter-example dhoondho. Ek bahut natural greedy hai **"sabse saste pehle sort karo aur saste sire se 3 ke bills banao"**: `10 20 30`, phir `40 ...`. Ye nyaay jaisa lagta hai, aur jab `n` 3 ka multiple ho to sahi jawab bhi deta hai.

**Par Example 2 par ye 90 deta hai, aur sahi jawab 80 hai!** 4 items ke saath saste sire wala grouping 10, 20 aur 30 ko saath rakhta hai, to 10 free hai aur 40 akela bachta hai, poora diya hua. Bacha hua item sabse sasta, 10, hona chahiye tha, sabse mehnga nahi. Yahi counter-example hai: `10 20 30 40`. Seekh: jab groups barabar nahi bant te, to **kis sire se shuru karte ho ye tay karta hai ki kaun bachta hai**, aur tum chahte ho ki bache hue saste hon.

2 aur lalchaane wale idea bhi fail hote hain:

- **Tokri ke order me 3 ke bills** (bina sort). `100 1 1 100 100 1` par bills `100 1 1` aur `100 100 1` hain: free items 1 aur 1 hain, to Meena 301 deti hai. Sorted, bills `100 100 100` aur `1 1 1` hain: 100 aur 1 free hain, to wo 202 deti hai.
- **"Har teesra item" galat jagah se gina.** Sabse mehnge pehle sort karke positions 1, 4, 7, ... free karna (0-based code me `i % 3 == 0`) har group ka sabse mehnga item free karta hai, jo offer kabhi allow nahi karta.

### Brute force

Seedha tareeka items ko bills me baantne ka har tareeka aazmaata hai. Saare bantwaare list karne ka ek saaf tareeka: pehla bina bill wala item lo; wo akela bill me jaata hai, ya 1 aur bina bill wale item ke saath, ya 2 aur ke saath. Ye sab aazmao, aur baaki ke saath bhi yahi karo.

```
best(set S of unbilled items):
    if S is empty: return 0
    i = the first item in S
    res = p[i] + best(S without i)                       // bill of 1
    for each j in S, j != i:
        res = min(res, p[i] + p[j] + best(S without i, j))   // bill of 2
        for each k in S after j:
            res = min(res, p[i] + p[j] + p[k] - min(p[i], p[j], p[k]) + best(S without i, j, k))
    return res
```

Har set (items ka bitmask) ke jawab yaad rakho, aur yahi hamara `brute.py` hai. Ye saaf sahi hai: ye har bantwaara aazmaata hai.

Ye kitna dheema hai? Bantwaaron ki ginti `2^n` se bhi tez badhti hai. Har set ki memory ke saath ye lagbhag `2^n` sets hain, har ek 3 wale `n^2` tak bills aazmaata hai. `n = 18` par ye pehle hi kuch million kadam hain, aur `n = 2 · 10^5` par ye bekaar hai: `2^200000` lagbhag 60000 digits ka number hai. Brute force sirf bahut chhote tests check karta hai.

> **Note:** "Groups me baanto" wali problem ke liye bitmasks par poori search accha checker hai, chahe wo sirf 15 se 20 items tak chale. Chhote random tests lagbhag har galat greedy pakad lete hain, jaise Example 2 dikhata hai: 4 items kaafi hain.

### Optimal

Haath wala run greedy sujhata hai: **daam sabse mehnge pehle sort karo, list ko upar se 3 ke groups me kaato, aur har poore group ka teesra item free karo.** 1 ya 2 items ka aakhri group, sabse saste wale, poora diya jaata hai.

Sorted list ki 1-based positions me free items positions **3, 6, 9, ...** hain; 0-based code me wo indices `i` jahan `i % 3 == 2`.

Chalo Example 1 chalate hain. Sabse mehnge pehle sorted: `500 450 300 250 200 150 100`.

- Index 0: 500, diya. Index 1: 450, diya. Index 2: 300, **free**.
- Index 3: 250, diya. Index 4: 200, diya. Index 5: 150, **free**.
- Index 6: 100, diya (wo aakhri bill me akela hai).

Diya: `500 + 450 + 250 + 200 + 100 = 1500`. Yahi jawab hai.

**Ye sahi kyun hai? Ek exchange argument, ginti me badla hua.** Koi bhi bantwaara lo, aur uske free items sabse mehnge se saste tak list karo: `f1 ≥ f2 ≥ ... ≥ fm`. `k`-th wale, `fk`, ko dekho. `f1, ..., fk` me se har ek apne 3 wale bill ka sabse sasta hai, to har ek ke 2 bill-saathi hain jo kam se kam utne mehnge hain, aur isliye kam se kam `fk` jitne mehnge. Ye `3k` alag items banate hain, sab kam se kam `fk` jitne mehnge. To sorted list me `fk` zyada se zyada position `3k` ka daam hai: **`fk ≤ q[3k]`**, jahan `q` sorted list hai, sabse mehnge pehle. Jodne par:

```
f1 + f2 + ... + fm  <=  q[3] + q[6] + ... + q[3m]  <=  q[3] + q[6] + ... (all full groups)
```

Greedy theek `q[3], q[6], q[9], ...` free karta hai, jo sabse badi possible value hai. **Koi bantwaara zyada free nahi kar sakta, to koi bantwaara kam nahi de sakta.**

Wahi idea swaps ki tarah bhi bataya ja sakta hai, jaise lesson karta hai. Ek best bantwaara lo jo greedy wala nahi hai. Sabse mehnga item `x` dekho jo greedy bantwaare se alag jagah par hai. Agar kisi 3 wale bill me sasta item hai jabki ek mehnga item 1 ya 2 wale bill me baitha hai, to unhe swap karo: mehnga item 3 wale bill me aata hai, aur uska free item sirf mehnga ho sakta hai ya waisa hi rehta hai. Agar 3 wale 2 bills "cross" karein, jaise `{500, 200, 150}` aur `{450, 300, 250}`, to beech ke items swap karo taaki 3 sabse mehnge saath hon: `{500, 450, 300}` aur `{250, 200, 150}`. Free items 150 aur 250 se 300 aur 150 ho jaate hain, aur kul free 400 se 450 ho jaata hai. Har swap free total ko kabhi chhota nahi karta, aur kaafi swaps ke baad hum greedy bantwaare tak pahunchte hain. To greedy bantwaara best jitna accha hai.

Chalo ginti wali seema Example 2, `40 30 20 10`, par check karte hain. 3 wala sirf 1 bill mumkin hai, to `m ≤ 1`, aur `f1 ≤ q[3] = 20`. Greedy theek 20 free karta hai. Saste sire wale grouping ne 10 free kiya, seema se neeche, isliye usne zyada diya.

Aur Example 1, `500 450 300 250 200 150 100`, par 3 wale 2 bills ki jagah hai, to `m ≤ 2`. Seema kehti hai ki sabse mehnga free item zyada se zyada `q[3] = 300` hai aur doosra zyada se zyada `q[6] = 150`, to koi bantwaara 450 se zyada free nahi karta. Greedy theek 300 aur 150 free karta hai. Haath se ise harane ki koshish karo: 450 free karne ke liye uske paas kam se kam 450 ke 2 items chahiye, par sirf 500 mehnga hai. Doosre bill me 250 free karne ke liye kam se kam 250 ke 2 aur items chahiye jo pehle se use na hue hon, par 500, 450 aur 300 pehle bill me baithe hain. Har koshish usi ginti se takraati hai.

Ties ke baare me ek chhoti detail: agar sorted list `5 5 5 5` hai, to free item teesra 5 hai. Kisi bhi 5 ko "free wala" kaha ja sakta hai; total wahi hai, to code ko kabhi tay nahi karna padta ki kaunsa.

Greedy ki cost sort hai, `O(n log n)`, plus 1 pass. Pass me kisi cheez ko 64 bits se zyada nahi chahiye.

**C++: sabse mehnge pehle sort karo, har teesra free.**

```cpp
sort(p.begin(), p.end(), greater<long long>());
long long pay = 0;
for (int i = 0; i < n; i++) {
    if (i % 3 != 2) pay += p[i];
}
cout << pay << "\n";
```

`greater<long long>()` sabse bade se neeche sort karta hai. `p` ek `vector<long long>` hai, to `pay` 64 bits me jodta hai.

**Java: upar sort karo, phir upar se padho.**

```java
Arrays.sort(p);
long pay = 0;
for (int i = 0; i < n; i++) {
    long price = p[n - 1 - i];
    if (i % 3 != 2) pay += price;
}
System.out.println(pay);
```

`long[]` par `Arrays.sort` tez primitive sort hai, par wo sirf upar sort karta hai. Reverse comparator ke saath objects sort karne ki jagah hum array ko ant se padhte hain: `p[n - 1 - i]` `i`-th sabse mehnga daam hai.

## Code likho

Agar ginti wala argument saaf hai, to code chhota hai. Pehle sanity checks:

- Kya list **sabse mehnge pehle** sorted hai (ya upar se padhi jaati hai)?
- Kya free item 0-based code me `i % 3 == 2` hai, har group ka teesra?
- Kya 1 ya 2 items ka aakhri group poora diya jaata hai?
- Kya total 64-bit hai?
- `n = 1` ya `n = 2` par kya jawab seedha jod hai?

[[code-tabs]]

Saare 5 programs daam sort karte hain, sabse mehnge se chalte hain, har teesra chhodte hain aur baaki jodte hain. C sabse mehnge pehle wale compare ke saath `qsort` use karta hai, aur JavaScript ek `Float64Array` sort karta hai, jo value se sort karta hai (saada array text ki tarah sort karta). C, C++ aur Java 64-bit integers me jodte hain; JavaScript numbers 2^53 tak exact hain, 2 · 10^14 se bahut upar.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur free items aate dekhte hain.

[[visual:diwali-bills-dry-run]]

Sort ke baad har teesra daam, pehle 300 aur phir 150, free hai; baaki 5 diye jaate hain, aur total 1500 hai.

**Time complexity:** sort ke liye O(n log n), aur pass ke liye O(n). `n = 2 · 10^5` par ye kuch million kadam hain, 1 second ke bahut andar.

**Space complexity:** daamon ke liye O(n). Pass ko sirf running total chahiye.

Dilchasp observations:

- **Sabse kam dena sabse zyada free karna hai.** Saare daamon ka jod fixed hai.
- **Free item ko 2 mehnge dost chahiye.** Yahi ek baat seema `fk ≤ q[3k]` deti hai.
- **Groups mehnge sire se shuru karo.** Tab bache hue sabse saste items hain.
- **Jab `n` 3 ka multiple ho, dono sire wahi jawab dete hain.** Isiliye saste sire wala greedy bahut tests paas karta hai aur phir bhi galat hai.

Humne kaise test kiya:

- Bitmask brute force ne har chhota test check kiya, 18 items tak.
- `n % 3` 1 ya 2 wale tests, jaise `10 20 30 40`, saste sire se grouping pakadte hain.
- Tokri me saste aur mehnge items mile hue tests tokri ke order me bill karna pakadte hain.
- 3 ya zyada items wala har test `i % 3 == 0` free karna pakadta hai.
- Jin tests ka total 2^31 - 1 ke paar jaata hai wo 32-bit total pakadte hain.
- Saare daam barabar wale tests ties check karte hain.

Aam galtiyan:

- Sabse saste sire se group karna.
- Bilkul sort na karna.
- Har group ka teesra nahi, pehla item free karna.
- Total ko `int` me rakhna.
- JavaScript array ko bina compare function ke sort karna, jo numbers ko text ki tarah sort karta hai.

Is chapter ke related problems: `most-shows-one-hall` (lesson ka activity selection exchange argument ke saath), `tempo-load-most-units` (prati box value se sort karo aur best pehle lo), aur `cheapest-pairing-of-rates` (ek list upar aur doosri neeche sort karo, swap se prove kiya).

Interview follow-ups:

- **Agar offer "`k` kharido, sabse sasta free" ho to?** Sabse mehnge pehle sort karo aur positions `k, 2k, 3k, ...` free karo. Wahi ginti wala proof 3 ki jagah `k` ke saath kaam karta hai.
- **Agar 3 wale bill me sabse sasta item aadhe daam par mile to?** Wahi grouping: bachat har free hue daam ka aadha hai, aur wahi seema lagti hai.
- **Agar har bill me theek 3 items hone chahiye, aur `n` 3 ka multiple ho to?** Greedy bantwaare me pehle se sirf poore bills hain, to jawab wahi hai.
- **Agar items ki categories hon aur bill 1 hi category ka hona chahiye to?** Har category ko alag se usi greedy se hal karo aur totals jodo.
- **Agar bills bhi print karne hon to?** Sorted list ko upar se 3 ke groups me print karo.

**Revision card:** sabse mehnge pehle sort karo; positions 3, 6, 9, ... (`i % 3 == 2`) free; baaki do; 64-bit. O(n log n). Proof: `k`-th sabse mehnge free item ke paas kam se kam utne mehnge `3k` items hain, to wo zyada se zyada `q[3k]` hai, aur greedy theek wahi free karta hai.

**Jab koi chunaav group ke sabse saste sadasya par "kharch" hota hai, to sabse mehnge sadasyon ko saath rakho aur saste walon ko bacha do: kisi bhi grouping par bharosa karne se pehle bache hue sire ko `10 20 30 40` jaise case par check karo.**
