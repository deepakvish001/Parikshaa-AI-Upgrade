## Samasya

**Har class ke `n` students ke roll numbers 1 se `n` tak hain. Sabko 1 line me aise khada karo ki bagal bagal khade kisi bhi 2 students ke roll numbers me kam se kam 2 ka farak ho. Aisi koi bhi line print karo, ya `-1` agar aisi line hai hi nahi.**

```
Input:
3
1
3
6

Output:
1
-1
2 4 6 1 3 5
```

1 student ki class 1 student ki line hai jiska koi padosi nahi, to `1` ek valid line hai. 3 ki class ke liye koi valid line hai hi nahi, aur editorial saabit karta hai kyun. 6 students ke liye `2 4 6 1 3 5` chalta hai: padosiyon ke beech ke gap 2, 2, 5, 2 aur 2 hain, sab kam se kam 2.

Judge ek checker use karta hai. **Koi bhi valid line accept hoti hai**, to tumhari line sample se alag ho sakti hai.

## Samasya samjho

Turant code par mat koodo. Pehle saaf saaf bolte hain ki valid line kya hai.

Line ek list `p[1..n]` hai, baayein se daayein padhi hui. Ise 3 test paas karne hain:

- **Har koi usme ek baar hai:** `p` `1..n` ka permutation hai. Har roll number theek ek baar aata hai, aur kuch aur nahi aata.
- **Padosi door hain:** 1 se `n - 1` tak har `i` ke liye `|p[i] - p[i + 1]| ≥ 2`.
- **Sirf padosi maayne rakhte hain:** 2 jagah door khade students ke koi bhi roll numbers ho sakte hain. `1 3 2` sirf isliye fail hota hai kyunki 3 aur 2 bagal bagal hain.

Seedhe shabdon me: **lagaatar roll numbers kabhi ek doosre ke bagal me nahi khade hone chahiye.** Roll numbers `x` aur `x + 1` kahin bhi ho sakte hain, bas padosi na hon.

Hal ka dhaancha, hal jaanne se pehle:

```
read n -> if no line can exist: print -1 -> else build a line by a fixed rule -> print it
```

> **Note:** "Koi bhi valid jawab print karo" wali problems ko ek checker jaanchta hai jo niyam test karta hai, tumhare output ko kisi rakhe hue jawab se milaata nahi. Sample 1 valid line dikhata hai; `n = 6` ke liye 90 valid lines hain. Sample se milaane ke liye apna hal mat modo.

### Input ke baare me sawaal

- Kitni classes? **10^4 tests tak.** Har ek ko output ki 1 line milti hai.
- Class kitni badi? **1 se 10^5 students,** aur saari classes milkar zyada se zyada 10^5 students.
- Kya `n` 1 ho sakta hai? **Haan.** 1 ki line me padosiyon ka koi joda nahi, to wo hamesha valid hai.

### Output ke baare me sawaal

- Kya jawab unique hai? **Nahi.** `n = 4` ke liye 2 lines hain, `n = 5` ke liye 14, `n = 7` ke liye 646. Koi bhi ek accept hoti hai.
- Jawab `-1` kab hai? **Sirf jab koi line na ho.** Hum saabit karenge ki ye theek 2 size par hota hai.
- Output me line kaisi dikhti hai? **1 line par `n` numbers, space se alag.**

Ab kaam samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Har construction problem ki tarah, **chhote cases haath se** shuru karo.

**Example 1:** `n = 2`.

**Kyun ye example?** Ye pehla size hai jahan padosi hote hain. Sirf lines `1 2` aur `2 1` hain, aur dono me 1 aur 2 bagal bagal 1 ke gap ke saath khade hain. To koi line nahi: jawab `-1` hai.

**Example 2:** `n = 3`.

**Kyun ye example?** Lagta hai ye chal jaana chahiye, cheezein phailaane ke liye 1 student zyada hai, par nahi chalta. Roll number 2 ko dekho. 3 ki line me har student ka kam se kam 1 padosi hai. Jo bhi 2 ke bagal me khada hai wo ya to 1 hai ya 3, aur dono 2 se theek 1 ka farak rakhte hain. To **2 hamesha niyam todta hai**, chahe kahin bhi khada ho. Jawab `-1` hai. Ye ek akele student se impossibility ka proof hai: hume saari 6 lines likhne ki zaroorat nahi padi.

**Example 3:** `n = 4`.

**Kyun ye example?** Ye pehla size hai jiska jawab hai, aur jawab tang hai. Phir se 2 ko rakhne ki koshish karo. Uske padosi usse kam se kam 2 ke farak par hone chahiye, to akela allowed padosi 4 hai. 3 ke liye bhi yahi: uska akela allowed padosi 1 hai. To 2 aur 3 dono ko line ke kisi sire par baithna padega (dono ka sirf 1 padosi ho sakta hai), 2 ke bagal me 4 aur 3 ke bagal me 1. Isse `2 4 1 3` ya uska ulta `3 1 4 2` milta hai, aur kuch nahi. `2 4 1 3` check karo: gap 2, 3 aur 2 hain. Valid.

`2 4 1 3` ko phir dekho. Even roll numbers pehle aate hain, phir odd. Chalo ye niyam `n = 6` par aazmaate hain: evens `2 4 6`, phir odds `1 3 5`, yaani `2 4 6 1 3 5`. Gap 2, 2, 5, 2, 2 hain. Valid. `n = 5` par: `2 4 1 3 5`, gap 2, 3, 2, 2. Valid.

Observations:

- **Evens ke andar padosiyon me theek 2 ka farak hai.** Odds ke andar bhi yahi. To check karne ki akeli jagah wo hai jahan 2 hisse milte hain.
- **Milne ki jagah par sabse bada even 1 ke bagal me khada hai.** Sabse bada even `n` ya `n - 1` hai, aur 1 tak ka gap us number se 1 kam hai.
- **`n ≥ 4` ke liye sabse bada even kam se kam 4 hai,** to milne ki jagah ka gap kam se kam 3 hai.
- **`n = 2` aur `n = 3` ke liye sabse bada even 2 hai,** aur 1 tak gap sirf 1 hai. Niyam wahan toot ta hai, jo hamare proof se milta hai ki ye size impossible hain.
- **`n = 1` ke liye koi even nahi,** aur line bas `1` hai.

### Brute force

Seedha tareeka hai search. Line baayein se banao. Har jagah par har wo unused roll number aazmao jo abhi rakhe gaye number se kam se kam 2 ke farak par ho. Agar koi number fit na ho, to peeche jaakar pehle ka koi choice badlo.

```
search(line):
    if line has n numbers: return found
    for v = 1 to n:
        if v is unused and (line is empty or |v - last| >= 2):
            add v to line
            if search(line): return found
            remove v
    return not found
```

Ye sahi hai, kyunki ye niyam maanne wala har permutation aazmaata hai, to line tabhi milti hai jab wo maujood ho. Yahi hamara `brute.py` hai, aur ye khud bhi pakka karta hai ki `n = 2` aur `n = 3` `-1` dete hain.

Ye kitna dheema hai? Sabse bure case me search `n!` tak adhoori lines dekhta hai. `n = 12` ke liye ye lagbhag 4.8 · 10^8 hai, aur `n = 20` ke liye lagbhag 2.4 · 10^18. Practice me ye aksar line jaldi dhoondh leta hai, par iski koi guarantee nahi, aur 10^5 tak ke size ke saath hume bina kisi search wala niyam chahiye.

> **Note:** Brute force ka ek aur faayda hai: ye `n` ke 1 se 7 tak ke liye ginti 1, 0, 0, 2, 14, 90, 646 print karta hai. Jab brute force theek unhi size par "0" bole jinhe tumhara proof impossible kehta hai, aur baaki har jagah "kuch", to proof aur brute force dono shayad sahi hain.

### Optimal

**Saare even roll numbers badhte kram me print karo, phir saare odd roll numbers badhte kram me**, sirf `n = 2` aur `n = 3` ko chhodkar, jahan hum `-1` print karte hain.

```
if n == 2 or n == 3: print -1
else: print 2 4 6 ... (evens up to n), then 1 3 5 ... (odds up to n)
```

**`n ≥ 4` ke liye ye valid kyun hai?** 3 niyam check karo.

- **Permutation:** 1 se `n` tak har number ya to even hai ya odd, to wo apne hisse me theek ek baar print hota hai.
- **Ek hisse ke andar gap:** padosi `v` aur `v + 2` hain, to gap theek 2 hai.
- **Jahan hisse milte hain wahan gap:** aakhri even `E` hai, `n` se chhota ya barabar sabse bada even number. Pehla odd 1 hai. Kyunki `n ≥ 4`, `E ≥ 4`, to gap `E - 1 ≥ 3` hai.

**`n = 1` ke liye ye valid kyun hai?** Line `1` ka koi padosi nahi, to niyam ke paas test karne ko kuch nahi.

**`n = 2` aur `n = 3` ke liye `-1` sahi kyun hai?** Roll number 2 line me hai aur uska kam se kam 1 padosi hai. Har doosra roll number, 1 ya 3, 2 se 1 ka farak rakhta hai. To har line niyam todti hai.

Sab milakar: **jawab theek `n = 2` aur `n = 3` ke liye `-1` hai**, aur evens-phir-odds har doosre size par chalta hai.

Ye dekhna madad karta hai ki ye akela jawab kyun nahi hai. `n ≥ 5` ke liye odds-phir-evens bhi chalta hai: uska milne ka gap sabse bada odd minus 2 hai, aur sabse bada odd kam se kam 5 hai, to wo gap kam se kam 3 hai. `n = 7` ke liye wo `1 3 5 7 2 4 6` hai, aur sample 3 use ek aur accepted jawab ki tarah batata hai. Checker wala judge dono accept karta hai. Hum phir bhi evens-phir-odds chunte hain kyunki yahi wo akela niyam hai jo `n = 4` ko bhi dhakta hai, to code me special case sirf 2 impossible size hain. Jab constructions me se chunna ho, to sabse kam exceptions wala chuno: har exception code ki ek line hai jo galat ho sakti hai, aur har ek ko apna test chahiye. Yahan 1 niyam aur 1 `if` saare 10^5 size dhak lete hain.

Ab galat raaste.

Pehla hai **pehle odds, phir evens**: `n = 4` ke liye `1 3 2 4`. Ye wahi idea ulta lagta hai, aur `n = 5` par chalta hai, `1 3 5 2 4`, aur har bade size par bhi. Par milne ki jagah par sabse bada odd 2 ke bagal me khada hai, aur `n = 4` ke liye sabse bada odd 3 hai. Gap 1 hai. **Ye galat jawab deta hai!** Hisson ka kram maayne rakhta hai: even hissa pehle aana chahiye, taaki milne ka gap `E - 1` ho, aur `E ≥ 4` use bada banata hai. Seekh: jab construction me koi khaas jagah ho, to use us sabse chhote size par check karo jis par use chalna hai. Yahan wo `n = 4` hai, wo size jiski sirf 2 valid lines hain.

Doosra hai **zig-zag** `1 n 2 n-1 3 ...`. Ye bahut bade gap, `n - 1`, se shuru hota hai, aur construction problems ka ek standard tukda hai, isliye lalchaata hai. Par iske gap `n - 1, n - 2, n - 3, ...` hain, har kadam 1 ghat te hue, aur aakhri gap 1 hai. `n = 4` ke liye ye `1 4 2 3` deta hai, jahan 2 aur 3 padosi hain. Zig-zag sahi auzaar hai jab tumhe **sab alag** gap chahiye, tab nahi jab sab bade chahiye.

Teesra hai **har chhote `n` ko impossible maanna**: saare `n ≤ 3` ke liye `-1` print karna. 1 ki class ki valid line hai, `1`, kyunki check karne ko koi padosi nahi. "Koi padosi nahi" ka matlab hai niyam maana gaya, ye nahi ki toota. Hamesha `n = 1` ko theek niyam se check karo.

**Checker kaise likhoge?** `n` padho. Agar `n` 2 ya 3 hai, to sirf `-1` accept karo. Warna theek `n` tokens padho. Har ek 1 se `n` tak ka integer hona chahiye; use `seen` array me mark karo aur dohraav reject karo. Pichhli value yaad rakho aur `|x - prev| < 2` par reject karo. Baaki size par `-1` reject karo aur ant me bache tokens reject karo. Us checker aur `n` ke 1 se 2000 tak ke loop ke saath, odds-pehle wala bug `n = 4` par aur zig-zag `n = 4` par dikh jaata hai, ek second ke andar.

**C++: evens, phir odds, 1 output string me.**

```cpp
int t;
cin >> t;
string out;
for (int c = 1; c <= t; c++) {
    int n;
    cin >> n;
    if (n == 2 || n == 3) { out += "-1\n"; continue; }
    vector<int> p;
    for (int v = 2; v <= n; v += 2) p.push_back(v);
    for (int v = 1; v <= n; v += 2) p.push_back(v);
    for (int i = 0; i < n; i++) {
        out += to_string(p[i]);
        out += (i == n - 1 ? '\n' : ' ');
    }
}
cout << out;
```

**Java: wahi ek array aur `StringBuilder` ke saath.**

```java
int t = in.nextInt();
StringBuilder out = new StringBuilder();
for (int c = 1; c <= t; c++) {
    int n = in.nextInt();
    if (n == 2 || n == 3) { out.append("-1\n"); continue; }
    int[] p = new int[n];
    int k = 0;
    for (int v = 2; v <= n; v += 2) p[k++] = v;
    for (int v = 1; v <= n; v += 2) p[k++] = v;
    for (int i = 0; i < n; i++) out.append(p[i]).append(i == n - 1 ? '\n' : ' ');
}
System.out.print(out);
```

`n = 1` ke liye even loop chalta hi nahi, odd loop 1 jodta hai, aur line `1` hai, to kisi special case ki zaroorat nahi.

## Code likho

Pehle sanity checks:

- Kya `n = 2` aur `n = 3` hi akele size hain jo `-1` print karte hain?
- Kya `n = 1` `1` print karta hai?
- Kya evens odds se pehle aate hain?
- Kya har hissa 2 ke kadam se badhta hai aur `n` par rukta hai?
- Kya har test theek 1 line hai, aur output ant me ek baar print hota hai?

[[code-tabs]]

Saare 5 programs `t` padhte hain, `n = 2` aur `n = 3` par `-1` dete hain, aur warna even roll numbers 2 se upar, phir odd wale 1 se upar print karte hain. Har ek output jama karke 1 baar me likhta hai.

Multi-test format par ek baat. `t` ek baar padho, phir har test ka theek 1 number, aur agla padhne se pehle har test ka jawab do. 1 class se agli class tak koi state mat rakho: 6 ki class ki line 1 ki class me nahi aani chahiye. Loop ke andar nayi list banana, jaise saare 5 programs karte hain, is galti ko namumkin bana deta hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain: 1, 3 aur 6 ki classes.

[[visual:line-dry-run]]

1 ki class me koi even nahi, to sirf roll number 1 judta hai aur line `1` hai. 3 ki class ka jawab turant `-1` hai. 6 ki class me evens 2, 4, 6 pehle judte hain, phir odds 1, 3, 5, aur akela bada gap, 1 ke bagal me 6, milne ki jagah par hai.

**Time complexity:** har test O(n), to poori file O(total of n), zyada se zyada 10^5 kadam.

**Space complexity:** ek test ki line aur output ke liye O(n).

Dilchasp observations:

- **1 student impossibility saabit kar sakta hai.** `n ≤ 3` par roll number 2 ke sirf bure padosi hain.
- **Tang case pattern dikhata hai.** `n = 4` me sirf `2 4 1 3` aur uska ulta hai, aur dono evens aur odds ko alag hisson me rakhte hain.
- **Do hisson wale construction ki 1 kamzor jagah hai:** jahan 2 hisse milte hain. Use sabse chhote size se check karo.
- **Standard tukdon ke apne kaam hain.** Zig-zag saare gap alag banata hai; even-phir-odd saare gap kam se kam 2 banata hai.

Humne kaise test kiya:

- Exhaustive search `brute.py` ne har chhota test jaancha, ye bhi ki `n = 2` aur `n = 3` ki koi line nahi.
- 4 ki bahut si classes odds-pehle aur zig-zag ko pakadti hain.
- 1 ki classes us program ko pakadti hain jo har `n ≤ 3` ko impossible maanta hai.
- 10^5 tak ki badi classes speed aur sabse bada output, lagbhag 590 KB, check karti hain.
- 10^4 chhoti classes check karti hain ki har test ko apni line mile.

Aam galtiyan:

- Pehle odds, phir evens, jo `n = 4` par fail hota hai.
- Zig-zag `1 n 2 n-1 ...`, jiska aakhri gap 1 hai.
- `n = 1` par `-1` print karna.
- Haath se kuch hi lines aazmaakar `n = 4` par `-1` print karna.
- Ye sochna ki output sample se milna chahiye.

Is chapter ki judi problems: `no-fixed-point-order` (aisa permutation jisme koi apni jagah na rahe), `spaced-ones-string` (ones jo kabhi bagal bagal na hon) aur `k-distinct-gaps-order` (aisa permutation jiske padosi gap theek `k` alag values lein, jahan zig-zag sahi auzaar hai).

Interview follow-ups:

- **Agar gap kam se kam 3 hona chahiye?** Phir se chhote `n` haath se aazmao. Har teesra number lena, `3 6 9 ... 2 5 8 ... 1 4 7 ...`, dono milne ki jagahon par dhyaan maangta hai, aur zyada chhote size impossible ho jaate hain.
- **Agar line ek gol ghera ho, to 2 sire bhi padosi hon?** Evens-phir-odds beech me `E` ko 1 ke bagal me rakhta hai aur ghoomne par `2` ko `n` ya `n - 1` ke bagal me, to ghoomne wala gap check karo; kuch chhote size badal jaate hain.
- **Kitni valid lines hain?** Brute force 1, 0, 0, 2, 14, 90, 646 deta hai. Bade `n` ke liye unhe ginne ke liye dynamic programming chahiye, course me bahut baad me.
- **Agar kuch students pehle se khade hon?** Tab koi fixed niyam kaam nahi karta, aur search ya koi samajhdaar tark chahiye.
- **Agar dictionary order me sabse pehli line chahiye?** Brute force use dhoondhta hai; bade `n` ke liye tum use greedy banaoge, hamesha wo sabse chhota number lekar jo abhi bhi line poori karne ka raasta chhode.

**Revision card:** padosiyon me kam se kam 2 ka farak; `-1` theek `n = 2, 3` par (roll number 2 ke sirf bure padosi); warna evens upar, phir odds upar, jaise `2 4 1 3`; milne ka gap `E - 1 ≥ 3`; odds-pehle `n = 4` par fail.

**Impossible size 1 atke hue element se saabit karo, baaki ko 2 hisson me baant kar banao, aur us 1 jagah ko check karo jahan hisse milte hain.**
