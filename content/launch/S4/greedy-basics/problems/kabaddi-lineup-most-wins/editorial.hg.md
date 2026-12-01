## Samasya

**Hamare paas `n` raiders hain jinki taakat `r[i]` hai aur rival college ke paas `n` defenders hain jinki taakat `d[i]` hai. Har raider theek 1 defender se khelta hai. Duel hamari jeet tabhi hai jab hamara raider strictly zyada taakatwar ho. Lineup chuno aur sabse zyada jeet print karo.**

```
Input:
6
7 3 9 5 6 2
4 8 5 1 6 6

Output:
5
```

Sort karke hamare raiders `2 3 5 6 7 9` hain aur unke defenders `1 4 5 6 6 8`. 5 jeet wali ek lineup: 2 1 ko harata hai, 5 4 ko, 6 5 ko, 7 6 ko, 9 doosre 6 ko, aur 3 8 se khelta hai aur haarta hai.

## Samasya samjho

Chalo saaf bolte hain ki hum kya chunte hain aur kya fixed hai.

- **Fixed:** dono teams ki taakat. Rival lineup pehle hi de di gayi hai, to unke defenders hamari choice par react nahi karte.
- **Hum chunte hain:** ek jodi-banaavat. Har raider theek 1 defender se khelta hai aur har defender theek 1 raider se. Doosre shabdon me, hum apne raiders ko unki list ke saamne sajaate hain.
- **Hum ginte hain:** wo duels jahan hamara raider **strictly** zyada taakatwar hai. Barabar duel hamare liye haar hai. Badi jeet aur chhoti jeet barabar ginti hain, har ek 1.
- **Hum print karte hain:** 1 number, saari jodiyon me sabse zyada jeet.

2 chhoti baatein sab kuch tay karti hain:

- **Sirf taakat ka order maayne rakhta hai.** Hamara raider jeetega ya nahi, ye sirf is par depend karta hai ki "kya `r` `d` se bada hai?". To dono teams sort karne se kuch nahi khota.
- **Haara hua duel bhi ek duel hai.** Jo raider kuch nahi jeet sakta wo bekaar nahi: wo ek taakatwar defender ko raaste se hata sakta hai, taaki hamara koi taakatwar raider usse na bhide.

Solution ka dhaancha, use jaanne se pehle:

```
read n, r[1..n], d[1..n] -> sort both -> match them with 1 pointer -> print the wins
```

### Input ke baare me sawaal

- Kitne khiladi? **Har taraf `n`, 1 se 2 · 10^5 tak.**
- Taakat kitni badi? **1 se 10^9 tak**, to `int` har taakat rakh leta hai.
- Kya taakat dohra sakti hai? **Haan,** ek team ke andar bhi aur dono teams ke beech bhi. Barabar taakat me hi zyaadatar galtiyan chhupi hain.
- Kya input sorted hai? **Nahi.** Order bas wahi hai jisme coaches ne naam likhe.

### Output ke baare me sawaal

- Kitne numbers? **1.**
- Kya lineup print karni hai? **Nahi, sirf ginti.** Kai lineups same sabse achhi ginti tak pahunch sakti hain, aur ginti unique hai, isliye checker exact compare karta hai.
- Range kya hai? **0 se `n` tak.** Ye `int` me aata hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se hal karte hain.

**Example 1:** Sample 1 → `5`.

**Kyun ye example?** Isme ek raider (3) hai jo 1 ke alawa har defender se kamzor hai, ek defender (8) hai jise sirf 1 raider hara sakta hai, aur same taakat (6) ke 2 defenders hain. Sabse achhi lineup ko theek 1 duel chhodna padta hai, aur wo sahi wala hona chahiye.

**Example 2:** `r = 4 4 4`, `d = 4 4 4` → `0`.

**Kyun ye example?** Har duel tie hai. Ye shabd "strictly" check karta hai. Jo solution `>` ki jagah `>=` likhta hai wo yahan 3 print karta hai.

**Example 3:** `r = 5 3`, `d = 1 4` → `2`.

**Kyun ye example?** Ye sabse chhota case hai jahan "jeet pakki karne ke liye apna sabse achha raider unke sabse kamzor defender par lagao" fail hota hai. Wo rule 5 ko 1 ke khilaaf bhejta hai aur 3 ko 4 ke saamne chhodta hai: 1 jeet. Sahi lineup, 3 1 ke khilaaf aur 5 4 ke khilaaf, dono jeetti hai.

**Example 4:** `r = 1 4 5`, `d = 2 3 6` → `2`.

**Kyun ye example?** Sorted lists ko rank by rank jodne se `1 vs 2`, `4 vs 3`, `5 vs 6` milta hai: 1 jeet. Par 4 2 ko harata hai aur 5 3 ko, aur taakat 1 wala raider taakat 6 wale defender ko leta hai: 2 jeet. Ek taakatwar defender rank wali jodi ko line se bahar dhakel deta hai.

Chalo Example 1 par sabse kamzor defender se shuru karke sochte hain. Sorted defenders `1 4 5 6 6 8` hain. Taakat 1 wale defender ko kaun harae? Hamara har raider hara sakta hai. Agar hum 9 ko lagaate hain, to humne us akele raider ko barbaad kar diya jo 8 ko hara sakta hai. Agar hum 2 ko lagaate hain, jo sabse kamzor raider hai jo phir bhi jeetta hai, to humne sabse kam keemti jeetne wala kharch kiya. To **2 1 ko harata hai**.

Agla defender: 4. Bache hue raiders `3 5 6 7 9` hain. Raider 3 4 ko nahi hara sakta. Kya raider 3 kisi bache defender ko hara sakta hai? Nahi: har bacha defender kam se kam 4 hai. To raider 3 jeetne ke liye bekaar hai. Hum use kisi se haarne ke liye alag rakhte hain. 4 ko harane wala sabse kamzor raider 5 hai: **5 4 ko harata hai**.

Agla: 5. Bache raiders `6 7 9`. **6 5 ko harata hai**. Agla: 6. **7 6 ko harata hai**. Agla: doosra 6. **9 6 ko harata hai**. Aakhri defender, 8, ko raider 3 milta hai, jo haarta hai. Total: 5 jeet. Ye jawab se milta hai.

**6 jeet kyun nahi?** Ye dekhna madad karta hai ki jawab bada kyun nahi ho sakta, sirf ye nahi ki 5 mumkin hai. Defender 8 ko sirf raider 9 hara sakta hai. Taakat 6 ke 2 defenders ko sirf raiders 7 aur 9 hara sakte hain. To 3 defenders `6, 6, 8` ko milkar sirf 2 raiders `7, 9` hara sakte hain, aur 2 raiders zyada se zyada 2 duels jeette hain. Un 3 defenders me se kam se kam 1 na hara rehta hai, to zyada se zyada 5 jeet. Aise arguments ("in `k` defenders ko `k` se kam raiders hi hara sakte hain") se tum khud ko, ya interviewer ko, yakeen dilaate ho ki ek ginti sabse achhi mumkin hai.

Observations:

- **Unke defenders ko sabse kamzor se sabse taakatwar tak sambhalo.** Sabse kamzor defender sabse aasaan jeet hai, to agar koi jeet mumkin hai, to wahan mumkin hai.
- **Har defender ko us sabse kamzor raider se harao jo jeetta hai.** Taakatwar raiders baad me, taakatwar defenders ke khilaaf, zyada kaam ke hain.
- **Jo raider bache hue sabse kamzor defender ko nahi hara sakta, wo bache hue kisi ko nahi hara sakta.** Wo raider qurbaani banta hai aur un defenders me se kisi ek se khelta hai jinhe hum kabhi nahi harate.
- **Kyunki dono teams sorted hain, "current defender ko harane wala sabse kamzor raider" sirf aage badhta hai.** To 2 pointers ke saath 1 pass kaafi hai.

**Pehle ek galat mod.** Sort ke baad sabse natural idea: rank by rank jodo, hamara `k`-th sabse kamzor unke `k`-th sabse kamzor ke khilaaf, aur jeet gino. Ye "cheezein fair rakhta hai" aur 2 sorted lists ka seedha use lagta hai. Example 4 par ye 1 jeet deta hai. **Par ye galat jawab deta hai!** Jawab 2 hai. Dikkat 1 defender hai jo hum sabse taakatwar hai: rank wali jodi me wo upar baithta hai aur hamare har raider ko list me 1 jagah zyada upar dhakel deta hai. **Seekh: jab kuch khiladi kabhi nahi jeet sakte, to jodi ko tay karna chahiye ki wo kahan jaayein. Rank by rank kabhi jaan-boojh kar kamzor raider ko taakatwar defender ke khilaaf nahi bhejta, aur yahi wo move hai jo hume chahiye.**

**Doosra galat mod.** Ek chatur idea: "har jeet pakki karo: hamara sabse taakatwar raider unka sabse kamzor defender leta hai, hamara doosra sabse taakatwar unka doosra sabse kamzor, aur aise hi, jab tak hum jeet rahe hain". Example 3 par ye 5 ko 1 ke khilaaf bhejta hai (jeet) aur phir 3 ko 4 ke khilaaf (haar): 1 jeet. **Par ye galat jawab deta hai!** Jawab 2 hai. Taakatwar raider ne wo duel jeeta jo kamzor raider bhi jeet sakta tha, aur taakat 4 wale defender ke liye koi nahi bacha. **Seekh: bade fark se jeet barbaad taakat hai. Greedy ko utni hi kam taakat kharch karni chahiye jitne me jeet mil jaaye.**

**Teesra, chhota galat mod.** Sahi greedy, par `r[k] > d[w]` ki jagah `r[k] >= d[w]`. Example 2 par ye 3 print karta hai, par wahan har duel tie hai. **Seekh: statement ka comparison do baar padho. "Zyada taakatwar" matlab `>`.**

> **Note:** Matching greedy todne ka achha tareeka hai un 2 cheezon ko dhoondhna jinhe wo barabar maanta hai. "Rank se jodi" har raider ko 1 position se bandha maanta hai. "Sabse taakatwar sabse kamzor par" chhoti jeet aur badi jeet ko barabar maanta hai. Upar ka har counter-example 2 ya 3 khiladi lamba hai.

### Brute force

Surakshit tareeka kisi greedy par bharosa nahi karta. Wo graph banao jisme raider `i` defender `j` se juda hai jab `r[i] > d[j]`. Ek lineup theek is graph ki ek **matching** ke duels jeetti hai (pairs ka set jisme koi do baar nahi aata), aur koi bhi matching bache khiladiyon ko random jodkar poori lineup ban sakti hai. To jawab **maximum matching** ka size hai, jo augmenting paths dhoondhte hain. Hamara `brute.py` theek yahi karta hai. Ye worst case me lagbhag `O(n^3)` hai, 200 khiladiyon ke liye theek aur 2 · 10^5 ke liye bekaar.

Ek aasaan slow solution greedy ko seedhe tareeke se likhna hai:

```
sort r and d
used = all false, wins = 0
for each defender d[j], weakest first:
    for k = 0 .. n - 1:
        if not used[k] and r[k] > d[j]:
            used[k] = true, wins += 1
            break
print wins
```

Ye sahi hai (ye wahi greedy hai), par andar ka scan har baar 0 se shuru hota hai aur pehle se use hue saare raiders ke paar chalta hai. 2 · 10^5 khiladiyon ke liye wo lagbhag `2 · 10^10` steps tak hai, aur iska hamara C++ version sabse bade tests par 1 second ki limit se bahut zyada leta hai.

Barbaadi kahan hai? `d[j]` ko harane wala sabse kamzor raider `j` badhne par kabhi peeche nahi jaata, kyunki `d[j]` sirf badhta hai. Ek baar chhoda gaya har raider (use hua, ya bahut kamzor) har agle defender ke liye chhoda hi rehta hai. To scan wahin se aage chal sakta hai jahan ruka tha.

### Optimal

Dono teams ko ascending order me sort karo. Defenders par 1 pointer `wins` rakho: `d[0..wins-1]` haar chuke hain, aur `d[wins]` sabse kamzor defender hai jo abhi nahi haara. Apne raiders ko sabse kamzor se sabse taakatwar tak chalo:

- Agar `r[k] > d[wins]`, to raider `k` defender `wins` ko harata hai: `wins += 1`.
- Warna raider `k` `d[wins]` ko nahi hara sakta, to wo bache hue kisi ko nahi hara sakta. Wo qurbaani hai: wo un defenders me se kisi se khelega jo na haare rehte hain.

Aakhir me `wins` jawab hai. (Hum `d[wins]` padhne se pehle `wins < n` bhi check karte hain, agar har defender pehle hi haar chuka ho.)

Dhyaan do ki ye **raiders** ko order me chalta hai aur defenders ka pointer peeche-peeche aata hai, jabki slow version defenders ko chalta tha. Ye wahi matching hai: har defender, sabse kamzor pehle, pehle unused raider se haarta hai jo kaafi taakatwar ho, kyunki pointer walk ka chhoda har raider current defender ke liye kamzor tha aur isliye har agle ke liye bhi.

Chalo Example 1 ko sorted lists `r = 2 3 5 6 7 9`, `d = 1 4 5 6 6 8` ke saath chalaate hain:

| k | r[k] | d[wins] | r[k] > d[wins]? | wins | sacrifices |
|---|---|---|---|---|---|
| 0 | 2 | 1 | yes | 1 | 0 |
| 1 | 3 | 4 | no | 1 | 1 |
| 2 | 5 | 4 | yes | 2 | 1 |
| 3 | 6 | 5 | yes | 3 | 1 |
| 4 | 7 | 6 | yes | 4 | 1 |
| 5 | 9 | 6 | yes | 5 | 1 |

5 jeet, 1 qurbaani (raider 3), aur defender 8 na haara rehta hai. Table pehle wala haath ka run hai, line by line.

Example 4, `r = 1 4 5`, `d = 2 3 6`: raider 1 vs `d[0] = 2`, nahi, qurbaani. Raider 4 vs 2, jeet. Raider 5 vs 3, jeet. 2 jeet. Qurbaani (1) 6 ke khilaaf pahunchti hai, jo rank wali jodi nahi kar paayi.

Example 2, saare 4: raider 4 vs 4 jeet nahi hai, aur pointer kabhi nahi hilta: 0.

**Ye sahi kyun hai? Exchange argument.** Sabse kamzor defender `D` ko dekho. Agar koi raider `D` ko nahi harata, to koi raider kisi ko nahi harata, aur jawab 0 sahi hai. Warna maan lo `x` sabse kamzor raider hai jiske liye `x > D`. Hamara claim: **kisi optimal lineup me `x` `D` se khelta hai.** Koi bhi optimal lineup `L` lo.

- Agar `L` me `x` pehle se `D` se khelta hai, kaam ho gaya.
- Warna `L` me `D` kisi aur raider `y` se khelta hai, aur `x` kisi defender `E` se. Dono ko swap karo: ab `x` `D` se khelta hai aur `y` `E` se. Dono teams me har khiladi abhi bhi theek 1 duel me hai, aur sirf ye 2 duels badle.
    - **Case 1: `L` me `y` ne `D` ko haraya.** Tab `y > D`, aur kyunki `x` `D` ke upar sabse kamzor raider hai, `y ≥ x`. Swap ke baad `x` vs `D` jeet hai (kyunki `x > D`). Aur `y` vs `E` jeet hai jab bhi `x` vs `E` jeet tha, kyunki `y ≥ x > E`. To badle hue 2 duels pehle jitni baar ya zyada jeette hain.
    - **Case 2: `L` me `y` ne `D` ko nahi haraya.** Swap se pehle 2 duels zyada se zyada 1 jeet dete the (sirf `x` vs `E` jeet sakta tha). Swap ke baad `x` vs `D` akele hi jeet hai. To phir se jeet kam nahi hoti.

To nayi lineup bhi optimal hai, aur usme `x` `D` ke khilaaf hai. Ab `x` aur `D` ko hatao aur bache khiladiyon par wahi argument dohraao. `x` se kamzor raiders `D` ko nahi hara sakte, to wo bache hue kisi ko bhi nahi hara sakte: unhe qurbaani banana kuch nahi khota. Pointer walk kadam-kadam theek yahi karta hai, to wo ek optimal lineup banata hai. **Humne kabhi prove nahi kiya ki greedy smart hai; humne prove kiya ki koi bhi sabse achhi lineup bina koi jeet khoye greedy wali me badli ja sakti hai.**

**Taakatwar sire se wahi jawab.** Is greedy ka ek mirror version hai jo sabse taakatwar khiladiyon se shuru hota hai. Hamare sabse taakatwar raider ko unke sabse taakatwar defender se compare karo. Agar hamara zyada taakatwar hai, to wo jeet hai: le lo, aur dono pointers neeche le jao. Agar nahi, to unka sabse taakatwar defender hamare har khiladi ko harata hai, to use hamara sabse kamzor raider qurbaani ke roop me do aur unka pointer neeche aur hamara kamzor-sire ka pointer upar le jao. Example 1 par: 9 vs 8, jeet. 7 vs 6, jeet. 6 vs 6, jeet nahi, to raider 2 us 6 ko qurbaan hota hai. 6 vs 5, jeet. 5 vs 4, jeet. 3 vs 1, jeet. Phir se 5 jeet, alag lineup ke saath. Dono versions sahi hain; hamare code wala kamzor-sire ka version har team ke liye sirf 1 pointer chahta hai aur qurbaani ka hisaab nahi, to wo chhota program hai.

**Ek tasveer jo madad karti hai.** Dono teams ko 1 number line par rakho, raiders upar aur defenders neeche. Walk baayein se daayein chalta hai. Har baar jab wo aise raider se milta hai jo pehle unmatched defender ke daayein khada hai, to dono ke beech ek line kheenchta hai. Jin raiders ko apne baayein koi defender nahi milta wo qurbaani bante hain. Lines kabhi cross nahi hoti, aur har line jitni chhoti ho sake utni hai: bache sabse kamzor defender ke liye sabse kamzor jeetne wala.

**C++.**

```cpp
sort(r.begin(), r.end());
sort(d.begin(), d.end());
int wins = 0;
for (int k = 0; k < n; k++) {
    if (wins < n && r[k] > d[wins]) wins++;
}
cout << wins << '\n';
```

Taakat zyada se zyada `10^9` hai, to `vector<int>` kaafi hai, aur `int` par `sort` tez hai. Check `wins < n` pehle aata hai, to `d[wins]` kabhi end ke paar nahi padha jaata.

**Java.**

```java
Arrays.sort(r);
Arrays.sort(d);
int wins = 0;
for (int k = 0; k < n; k++) {
    if (wins < n && r[k] > d[wins]) wins++;
}
System.out.println(wins);
```

Primitive `int[]` par `Arrays.sort` bina objects ke in place sort karta hai. Java me bhi `&&` jaldi ruk jaata hai, to `d[wins]` surakshit hai.

**Complexity ke dabbe.** Matching `O(n^3)` hai aur seedha greedy scan `O(n^2)`. Sort ke baad pointer walk `O(n)` hai, to sorting `O(n log n)` par haavi hai. Kya sort chhod sakte hain? Uske bina "is defender ko harane wala sabse kamzor raider" ko har baar search chahiye; balanced tree (ek `multiset`) ke saath wo har defender par `O(log n)` hai, wahi total. Sorting aasaan hai.

## Code likho

Likhne se pehle sanity checks:

- Kya dono arrays ascending sorted hain?
- Kya comparison `>` hai, `>=` nahi?
- Kya pointer sirf jeet par hilta hai?
- Kya `d[wins]` padhne se pehle `wins < n` check hota hai?
- Kya hum `wins` print karte hain, qurbaaniyon ki ginti ya `n - wins` nahi?
- Kya input tez padha jaata hai? Sabse bade tests me 4 · 10^5 numbers hain; C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class.

**"Defenders ko chalo" kyun nahi?** Chala sakte ho: har defender ke liye, sabse kamzor pehle, raider pointer ko tab tak aage badhao jab tak defender se taakatwar raider na mile, aur mila to jeet gino. Ye wahi matching hai. Hamare code wala version raiders ko chalta hai kyunki tab har raider theek ek baar dekha jaata hai, loop ki lambai fixed `n` hai, aur qurbaaniyan aasaani se dikhti hain.

**Ek chhota stress test.** `n` 1 se 6 tak aur taakat 1 se 4 tak (bahut ties) ki random teams banao, matching wale brute force se compare karo, aur pehle fark par ruko. 3 galat solutions kuch hi koshishon me fail hote hain, `>=` wala to sahi jagah tie wale pehle hi input par.

**Galat solutions samples par kya print karte hain.** Rank se jodi Sample 1 par 3 print karti hai (`5 vs 5` aur `6 vs 6` ties hain, `3 vs 4` haarta hai). Sabse-taakatwar-sabse-kamzor-par bhi Sample 1 par 3 print karta hai: 9 1 ko leta hai, 7 4 ko, 6 5 ko, aur phir 5 6 ko nahi hara sakta aur walk ruk jaata hai. `>=` version Sample 2 par 3 print karta hai, jahan jawab 0 hai. Ye 3 dikhne wale samples se pakde jaate hain, jo sabse pehle samples chalane ki achhi wajah hai.

[[code-tabs]]

C++, Java aur Python versions same loop hain; Python reference qurbaaniyan bhi `rest` me ginta hai, jo neeche ka dry run dikhata hai. C version `qsort` aur ek comparator se sort karta hai jo `(p > q) - (p < q)` lautata hai. JavaScript version `Int32Array`s sort karta hai, jo numeric value se sort hote hain (plain array ka `sort()` strings compare karta, 10 ko 9 se pehle rakhta).

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Raiders sorted order me aate hain; har ek ya to sabse kamzor na haare defender ko harata hai ya qurbaani ke liye bachaya jaata hai.

[[visual:raid-duels-dry-run]]

Raider 2 1 ko harata hai, raider 3 1 qurbaani hai, aur raiders 5, 6, 7 aur 9 4, 5, 6 aur 6 ko harate hain. Pointer 5 par khatam hota hai, aur 5 print hota hai.

**Time complexity:** 2 sorts ke liye `O(n log n)`, phir walk ke liye `O(n)`. 2 · 10^5 khiladiyon ke liye ye kuch million steps hain, seedhe scan ke lagbhag 2 · 10^10 tak ke saamne.

**Space complexity:** 2 arrays ke liye `O(n)`; walk ko khud 2 counters chahiye.

Dilchasp observations:

- **Utni hi kam taakat kharch karo jitne me jeet mile.** Ye activity selection wali hi soch hai (jo show pehle khatam ho wo lo, sabse zyada jagah chhodte hue): baad ke liye sabse zyada resources chhodo.
- **Haarne walon ka bhi kaam hai.** Qurbaani us defender ko sokh leti hai jise hum kabhi nahi hara sakte, taaki kisi kaam ke raider ko na karna pade.
- **Sorting matching problem ko ek merge me badal deti hai.** Aam tool, maximum matching, bahut bhaari hai; khaas structure "raider ek threshold se neeche ke har defender ko harata hai" 2 sorted lists aur 1 pointer se kaam kara deta hai.
- **Strict ya non-strict jawab badalta hai, tareeka nahi.** `>=` ke saath wahi walk us version ko hal karta hai jahan ties ginti hain.
- **Exchange argument ek baar me 1 defender par kaam karta hai.** Sabse kamzor defender ka opponent fix karo, dono hatao, dohraao: zyaadatar sort-and-match greedy aise hi prove hote hain.

Humne kaise test kiya:

- Maximum-matching wale brute force ne har chhota test check kiya.
- Saare ties (`4 4 4` ke khilaaf `4 4 4`, aur bade shuffled copies) `>=` pakadte hain.
- Bahut se harane laayak defenders ke beech 1 bahut taakatwar defender rank se jodi pakadta hai; "shift" tests bhi, jahan har defender hamare kisi raider se 1 zyada taakatwar hai.
- Kamzor "bait" defenders jo hamare taakatwar raiders se thode neeche wale defenders ke saath mile hain, sabse-taakatwar-sabse-kamzor-par pakadte hain.
- Wo teams jahan hum sab jeette hain, ya kuch nahi, jawab `n` aur 0 check karti hain.
- 2 · 10^5 khiladi `O(n^2)` scan pakadte hain.

Aam galtiyan:

- Sorted lists ko rank by rank jodna.
- Sabse taakatwar raider ko sabse kamzor defender par lagana.
- "Zyada taakatwar" ke liye `>=` likhna.
- `wins < n` bhool jaana, aur har defender haar jaane par `d` ke end ke paar padhna.
- 2 me se sirf 1 team sort karna.
- Ulte comparator se defenders ko descending order me sort karna, to pointer unke sabse taakatwar defender se shuru hota hai aur lagbhag har raider qurbaani ban jaata hai.
- Haar par bhi pointer hilana, jo us defender ko chhod deta hai jise baad ka, zyada taakatwar raider abhi bhi hara sakta tha.

Is chapter ke related problems: `two-centre-exam-allotment` (ek key se sort, phir swap se prove hua greedy batwara), `cheapest-pairing-of-rates` (2 sorted lists jodne ka ek aur tareeka, wahan 1 ascending aur 1 descending) aur `token-power-game` (2 pointers jo saste items pehle kharch karte hain aur taakatwar sirf zaroorat par).

Interview follow-ups:

- **Agar tie aadhi jeet gine, aur hume sabse zyada points chahiye?** Tab seedha greedy kaafi nahi: kabhi-kabhi tie qurbaani se zyada keemti hai. Sabse taakatwar ko sabse taakatwar se compare karo: jeet sako to jeeto; warna sabse kamzor ko sabse kamzor se compare karo; warna sabse kamzor raider ko sabse taakatwar defender ke khilaaf qurbaan karo. Us 4-pointer greedy ko apna exchange proof chahiye.
- **Kya tum lineup print kar sakte ho?** Values ki jagah indexes sort karo, har jeet ki jodi record karo, phir qurbaaniyon ko na haare defenders se kisi bhi order me jodo.
- **Agar unki lineup fixed na ho, aur wo bhi hume nuksaan pahunchane ke liye chunein?** Tab ye ek game ban jaata hai, aur jawab is par depend karta hai ki pehle kaun chalta hai; ye ab ek sort nahi raha.
- **Agar har raider 2 duels tak khel sake?** Har raider ki copy banao (har raider do baar) aur wahi walk chalao; proof tab bhi chalta hai kyunki copies bas aur raiders hain.
- **Agar hume total fark bhi chhota rakhna ho?** Tab hume ginti se zyada ki parwah hogi, aur cost wali matching chahiye hogi.

**Revision card:** dono sort karo; apne khiladiyon ko sabse kamzor pehle chalo, unke par pointer `w` ke saath; `r[k] > d[w]` → jeet, `w++`; warna `r[k]` qurbaani hai; `w` print karo; `O(n log n)`; proof: sabse kamzor defender ko harane wala sabse kamzor raider kisi sabse achhi lineup me wo duel le sakta hai.

**Jab tum jeet ke liye 2 sorted lists jodte ho, to har target ko wo sabse kamzor resource do jo use phir bhi harata ho, aur na-umeed walon ko un targets ko sokhne do jinhe tum kabhi nahi hara sakte the.**
