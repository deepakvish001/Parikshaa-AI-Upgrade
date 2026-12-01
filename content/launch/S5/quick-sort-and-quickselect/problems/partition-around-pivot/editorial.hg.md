## Samasya

**Line ko aise badlo ki `x` se chhota har card pehle aaye, phir `x` ke barabar har card, phir `x` se bada har card. Har group ke andar purana kram rakho. Nayi line aur teeno group sizes print karo.**

```text
Input                      Output
8 40                       10 25 40 40 40 55 90 70
55 40 90 10 40 70 25 40    2 3 3
```

40 se chhote: 10, phir 25. Barabar: teen 40. Bade: 55, 90, 70, purane kram me, to 90, 70 se pehle rehta hai, bhale hi 70 chhota hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan teen sawaal sab tay karte hain: "kya group ke andar kram wahi rehna chahiye?", "kya `x` gayab ho sakta hai?" aur "kya main extra memory le sakta hoon?"

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` cards ki ek line aur ek number `x` milta hai.
- Har card theek **teen me se ek group** me jaata hai: `< x`, `== x`, `> x`.
- Groups is kram me aate hain: **less, equal, greater**.
- Group ke andar cards apna **purana kram** rakhte hain. Split **stable** hai.
- Hum nayi line aur **teen sizes** print karte hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> stableThreeWay(const vector<int>& a, int x, array<int, 3>& cnt) {
    // look at each card once and decide its group
    // keep the old order inside every group
    // return less + equal + greater, and fill cnt with the three sizes
}
```

Har line abhi nahi pata. Par ye pata hai ki function `a` padhta hai, use badalna zaroori nahi, aur utni hi lambi ek nayi line lautata hai.

### Input ke baare me sawaal

- Kya `x` cards me gayab ho sakta hai? **Haan.** Tab beech wala group khaali hai.
- Kya `x` kai cards par ho sakta hai? **Haan**, sab par bhi.
- Kya `n` 1 ho sakta hai? **Haan.**
- Numbers kitne bade hain? **`10^9` tak**, jo 32-bit `int` me aa jaata hai.
- Kitne cards? **`7 · 10^4` tak.**

### Output ke baare me sawaal

- Kya nayi line sorted hai? **Nahi.** Sirf teeno groups kram me hain. Group ke andar purana kram rehta hai, chahe wo ghatta hua ho.
- Khaali group ke liye kya print karein? **Uska size, 0.** Nayi line me us group ka koi card hota hi nahi.
- Kya teeno sizes ka jod hamesha `n` hai? **Haan.** Har card theek ek group me hai. Ye ek muft sanity check hai.

> **Note:** "Stable" shabd is samasya ka dil hai. Quick sort ka partition step, jo tumne lesson me dekha, list ko pivot ke aas-paas swaps se **in place** todta hai. Wo tez hai aur extra memory nahi leta, par wo **stable nahi** hai: ek swap ek card ko kai cards ke upar se kooda deta hai. Yahan kram maayne rakhta hai, to hum extra memory ki keemat chukayenge.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
x = 40,  55 40 90 10 40 70 25 40   ->  10 25 40 40 40 55 90 70   sizes 2 3 3
```

**Kyun ye example?** Ye pehla sample hai. Teeno groups bhare hue hain, `x` teen cards par hai, aur bada group `55 90 70` sorted nahi hai. Ye dikhata hai ki hum sort nahi kar rahe: 90, 70 ke aage rehta hai.

```text
x = 50,  80 20 60 20 90 10   ->  20 20 10 80 60 90   sizes 3 0 3
```

**Kyun ye example?** Ye doosra sample hai. Kisi ke paas 50 nahi, to beech wala group khaali hai aur uska size 0 hai. Aage wala group `20 20 10` bhi sorted nahi hai. Jo solution sochta hai "`x` cards me se ek hai", wo yahan fail hota hai.

```text
x = 7,  9 7   ->  7 9   sizes 0 1 1
```

**Kyun ye example?** Ye sabse chhota case hai jahan line sach me badalti hai. Card 9, `x` se bada hai aur use 7 ke peeche jaana hai. Kuch chhota nahi, to pehla size 0 hai.

Hand run ke liye hum pehla sample lenge: usme har tarah ka card hai.

Kuch observations:

- Card ka group **sirf card aur `x` par** nirbhar hai, kisi aur card par nahi. To har card ko ek baar dekhna use rakhne ke liye kaafi hai.
- Group ke andar kram wahi hai jis kram me hum aage se chalte hue cards se **milte** hain. Agar hum aage se chalein aur har card ko uske group ke end me append karein, to kram apne aap bana rehta hai.
- Teeno sizes bas "har group me kitne cards gaye" hain.
- Aakhri line teeno groups ko chipka kar banti hai: less, phir equal, phir greater.

### Brute force

Ek chalaak pehla idea hai: ye ek bahut chhoti key wala sort hai. Har card ko ek group number do:

```text
group(v) = 0 if v < x,   1 if v == x,   2 if v > x
```

Phir cards ko group number se sort karo. Group 0 ke cards pehle aate hain, phir 1, phir 2. Agar sort **stable** hai, to ek hi group number wale cards apna purana kram rakhte hain. Python ka `sorted` stable hai, to brute force teen lines ka hai:

```python
def group(v):
    return 0 if v < x else (1 if v == x else 2)

res = sorted(a, key=group)
cnt = [sum(1 for v in a if group(v) == g) for g in range(3)]
```

Ye sahi hai aur ye hamara checker hai. Sort ki keemat `O(n log n)` hai, jo `7 · 10^4` cards ke liye theek hai. To aage kyun dekhein? Do wajah. Pehli, sirf teen mumkin keys wale sawaal ke liye sort bahut zyada kaam hai. Doosri, C++ me `std::sort` stable **nahi** hai; tumhe `std::stable_sort` chahiye. Java me `int[]` par `Arrays.sort` sirf values sort karta hai aur key use hi nahi kar sakta. Jo learner C++ me `sort` se "group se sort" likhta hai, use sahi dikhne wala program milta hai jo kabhi-kabhi ek group ko bigaad deta hai. Ye jaal hai, to chalo kuch aisa banate hain jo apni banawat se hi stable ho.

> **Note:** Sort stable tab hai jab barabar keys wale do items usi kram me bahar aayein jis kram me andar gaye the. Merge sort, jo tumne pichhle chapter me banaya, stable hai agar merge tie par left item le. In-place partition wala quick sort stable nahi hai.

### Optimal

Line par aage se ek baar chalo. Teen khaali lists rakho: `less`, `equal`, `greater`. Har card `v` ke liye:

- agar `v < x`, use `less` me append karo;
- warna agar `v == x`, use `equal` me append karo;
- warna use `greater` me append karo.

End me nayi line `less + equal + greater` hai, aur sizes teeno lambaaiyan hain.

```python
def stable_three_way(a, x):
    less, equal, greater = [], [], []
    for i in range(len(a)):
        v = a[i]
        if v < x:
            less.append(v)
        elif v == x:
            equal.append(v)
        else:
            greater.append(v)
    cnt = [len(less), len(equal), len(greater)]
    return less + equal + greater, cnt
```

Ye stable kyun hai? Do cards `a[i]` aur `a[j]` lo jahan `i < j`, aur dono ek hi group me jaate hain. Loop `a[i]` se pehle milta hai aur use pehle append karta hai. Append list me pehle se maujood item ke **aage** kabhi kuch nahi daalta. To us group me `a[i]`, `a[j]` ke aage hi rehta hai. Poora proof bas itna hai.

Ye sahi kyun hai? Har card `x` se theek ek baar jaancha jaata hai aur theek ek list me jaata hai, wahi jo uski tulna kehti hai. Lists less, equal, greater ke kram me judti hain. To har chhota card har barabar card ke aage hai, aur har barabar card har bade card ke aage.

Chalo pehle sample par haath se chalate hain, index 0 se. `x = 40`.

```text
i   a[i]   compare with 40    less        equal        greater
0   55     bigger             []          []           [55]
1   40     equal              []          [40]         [55]
2   90     bigger             []          [40]         [55 90]
3   10     smaller            [10]        [40]         [55 90]
4   40     equal              [10]        [40 40]      [55 90]
5   70     bigger             [10]        [40 40]      [55 90 70]
6   25     smaller            [10 25]     [40 40]      [55 90 70]
7   40     equal              [10 25]     [40 40 40]   [55 90 70]
```

Jodne par: `10 25 40 40 40 55 90 70`. Sizes: `2 3 3`. Dono lines expected output se milti hain. Aur `2 + 3 + 3 = 8 = n`, to koi card khoya nahi.

Row 5 dekho. Card 70, 90 se chhota hai, par baad me aata hai, to wo 90 ke **peeche** jaata hai. Yahi stability hai. Sort hota to 70 pehle aata.

Ab doosra sample, `x = 50`, jaldi se:

```text
i   a[i]   group     less          equal   greater
0   80     bigger    []            []      [80]
1   20     smaller   [20]          []      [80]
2   60     bigger    [20]          []      [80 60]
3   20     smaller   [20 20]       []      [80 60]
4   90     bigger    [20 20]       []      [80 60 90]
5   10     smaller   [20 20 10]    []      [80 60 90]
```

`equal` poore samay khaali rehta hai. Output `20 20 10 80 60 90` aur `3 0 3` hai.

C me hum teeno temporary lists chhod sakte hain. Pehla pass teeno sizes ginta hai. Phir pata hai ki jawab me har group kahan shuru hota hai: `less` index 0 par, `equal` `cnt[0]` par, `greater` `cnt[0] + cnt[1]` par. Doosra pass har card ko uske group ki agli khaali jagah par likhta hai. Ye counting sort wala hi idea hai, aur ye bhi stable hai, kyunki har group ke andar hum cards ko milne ke kram me likhte hain.

Chalo C version ko doosre sample par jaanchein. Pehla pass `3 0 3` ginta hai. To `less` index 0 par shuru hota hai, `equal` index 3 par, aur `greater` bhi index 3 par, kyunki equal group khaali hai. Doosra pass 80 ko index 3 par likhta hai, 20 ko index 0 par, 60 ko index 4 par, 20 ko index 1 par, 90 ko index 5 par aur 10 ko index 2 par. Array `20 20 10 80 60 90` hai, wahi jawab. Dhyan do ki `equal` aur `greater` ek hi index par shuru hote hain. Ye theek hai: koi card kabhi `equal` wali jagah par nahi likhta, to kuch overwrite nahi hota.

Ab galat mod. Har ek asli bug hai jo kuch tests paas kar leta hai.

**Galat mod 1: teen ki jagah do groups.** "Chhote cards aage, baaki peeche." Code `less` aur `rest` rakhta hai, jahan `rest` me har card `>= x` hai. Pehle sample par `rest` hai `55 40 90 40 70 40`: 40 bade cards ke beech mile hue hain. Output line `10 25 55 40 90 40 70 40` hai, jo galat hai. Ye sirf tab sahi hai jab har 40 pehle se har bade card ke aage ho, jaise sorted line me. **Seekh: jab sawaal me teen groups hain, to code ko teen jagah chahiye. "Chhota nahi" aur "barabar" ek baat nahi.**

**Galat mod 2: in-place swap partition.** Tumne lesson me Dutch national flag pass seekha. Wo swaps se teeno groups banata hai, ek pass me, bina extra memory ke. Chalo use pehle sample `55 40 90 10 40 70 25 40` par chalate hain, `lt = 0`, `i = 0`, `gt = 7` ke saath.

```text
i=0: 55 > 40, swap a[0] with a[7]:  40 40 90 10 40 70 25 55   gt=6
i=0: 40 == 40, i=1
i=1: 40 == 40, i=2
i=2: 90 > 40, swap a[2] with a[6]:  40 40 25 10 40 70 90 55   gt=5
i=2: 25 < 40, swap a[0] with a[2]:  25 40 40 10 40 70 90 55   lt=1, i=3
i=3: 10 < 40, swap a[1] with a[3]:  25 10 40 40 40 70 90 55   lt=2, i=4
i=4: 40 == 40, i=5
i=5: 70 > 40, swap a[5] with a[5]:  25 10 40 40 40 70 90 55   gt=4
```

Groups sahi hain: `25 10`, phir teen 40, phir `70 90 55`. Sizes `2 3 3` sahi hain. Par groups ke andar kram toot gaya: 25, 10 ke aage kood gaya, aur 55 peeche kood gaya. Expected line `10 25 40 40 40 55 90 70` hai. **Seekh: in-place partition tez hai aur memory bachata hai, par swaps cards ko lambi doori tak le jaate hain, isliye wo stable nahi. Jab samasya kahe "kram rakho", to extra arrays lo.**

**Galat mod 3: `x` ek card hai.** Quick sort me pivot array ka ek element hota hai, to beech ke group ke liye `1` print karne ka mann karta hai. Doosre sample par kisi ke paas 50 nahi, aur wo code `3 0 3` ki jagah `3 1 2` print karta hai. Pehle sample par `x` teen cards par hai, aur wo `2 1 5` print karta hai. **Seekh: yahan `x` pukaari gayi value hai, chuna gaya card nahi. Barabar cards gino; unki ginti kabhi maan kar mat chalo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya ek alag `== x` branch hai, taaki barabar cards ka apna group bane? Haan.
- Kya hum index 0 se chalte hain aur **append** karte hain, taaki har group ke andar kram bana rahe? Haan.
- Kya hum less, equal, greater ke kram me jodte hain? Haan.
- Kya equal group khaali ho sakta hai, aur tab hum 0 print karte hain? Haan, uski lambaai 0 hai.
- Kya teeno sizes ka jod `n` hai? Haan.
- Kya hum numbers ek-ek space se alag print karte hain, aur sizes doosri line par? Haan.

Java me hum `n` size ke teen `int[]` arrays aur teen write counters lete hain, phir unhe chipkane ke liye `System.arraycopy`. C++ me teen `vector<int>` aur `insert`. C me upar bataya count-then-place version, to sirf ek extra array chahiye. Kisi version ko recursion nahi chahiye.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par step by step dekhte hain: har card ek baar padha jaata hai aur apni list ke end me append hota hai.

[[visual:partition-dry-run]]

### Time complexity kya hai?

Har card `x` se zyada se zyada do baar compare hota hai aur ek baar append. Lists jodna har card ko ek baar aur copy karta hai. To Time complexity `O(n)` hai: sabse bade test ke liye lagbhag `7 · 10^4` steps. Stable sort wala brute force `O(n log n)` hai, lagbhag 17 guna zyada comparisons, phir bhi tez, par zaroorat se zyada kaam.

### Space complexity kya hai?

Teeno lists milkar `n` cards rakhti hain, aur jawab `n` aur. To extra space `O(n)` hai. Lesson ka in-place partition `O(1)` extra space leta hai, aur yahi bachat wo stability ki keemat par khareedta hai.

### Dilchasp observations

- Ye quick sort ka **partition** step hai, stable tareeke se. Quick sort pivot ke group ko beech me rakhta hai aur phir dono taraf recursion se sort karta hai. Yahan hum ek split ke baad ruk jaate hain.
- Agar tum ye split `less` group ke andar aur `greater` group ke andar phir lagao, har baar naya `x` lekar, to tumhe ek stable quick sort milega. Use har level par `O(n)` extra memory chahiye, isliye asli quick sorts in place aur unstable hote hain.
- Output line sorted tabhi hai jab har group purani line me pehle se badhte kram me tha.
- Beech wale group me sab ek hi number hai, to uska andar ka kram output me dikh hi nahi sakta. Stability sirf bahar ke do groups ke liye maayne rakhti hai.
- `x` ko har card se chhota pukaarne par line nahi badalti, sizes `0 0 n`. `x` ko har card se bada pukaarne par bhi line nahi badalti, sizes `n 0 0`.
- Agar cards records hote (naam aur number), to beech wale group ko bhi stability chahiye hoti: ek hi number wale do students ko apna kram rakhna padta. Hamara teen-list code ye pehle se karta hai.

### Aam galtiyan

- Teen ki jagah do groups: barabar cards bade cards ke saath mil jaate hain.
- In-place swaps: groups sahi, unke andar kram galat.
- Beech ke size ke liye `1` print karna: `x` hamesha theek ek card par nahi hota.
- C++ me group-number comparator ke saath `std::sort`: stable nahi. `std::stable_sort` chalega.
- Pehli branch me `<=` se compare karna: tab barabar cards aage wale group me chale jaate hain, aur beech wala group hamesha khaali.
- Doosri output line bhool jaana, ya sizes galat kram me print karna.

### Brute force se testing

Brute force group number se stable sort hai, jis par bharosa aasaan hai. Dono ko bahut si chhoti random lines par chalao, values 1 se 9 aur `x` 1 se 9, taaki barabar cards baar-baar aayein aur `x` kabhi gayab ho. Galat mod 1 aur 2 pehle kuch runs me hi dikh jaate hain; galat mod 3 tab dikhta hai jaise hi `x` gayab ho ya dohraya jaaye.

### Edge cases jo hamare tests jaanchte hain

Ek student, values ke beech gayab `x`, har card `x` ke barabar, har card kisi aur ek value ke barabar, `x` har card se chhota, `x` har card se bada, sorted line, ulti line, values 1 aur `10^9`, bade cards ke beech rakhe kai `x` cards, aur `7 · 10^4` cards ki lines.

### Interview follow-ups

- "Ise in place karo." Tab tum `O(n)` time aur `O(1)` memory me kisi seedhe tareeke se kram nahi rakh sakte. Ye saaf kaho, aur agar stability chhod sakte hain to Dutch national flag pass offer karo. Wahi agli samasya hai.
- "Sirf do groups, `< x` aur `>= x`, in place aur stable." In place ab bhi aasaan nahi; extra array ke saath ye wahi teen-list idea hai, do lists ke saath.
- "Batao equal group kis index par shuru aur khatam hota hai." Wo `cnt[0]` aur `cnt[0] + cnt[1] - 1` hai, theek wahi jo quick sort ko dono taraf recurse karne ke liye chahiye.
- "Do values `x < y` ke aas-paas teen groups me todo." Wahi loop teen branches ke saath: `< x`, `x` aur `y` ke beech, `> y`.

**Reflection naye idea ko purane se jodta hai: partition matlab "har item ka group tay karo, phir groups chipkao", aur purana kram rakhne ki keemat wahi extra array hai jisne merge sort ko stable banaya tha.**
