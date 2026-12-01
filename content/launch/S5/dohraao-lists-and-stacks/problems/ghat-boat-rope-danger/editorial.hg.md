## Samasya

**Har din `d` ke liye pehla baad wala din `j` dhoondho jiska level din `d` ke level se `c` se zyada upar ho (`a[j] > a[d] + c`), aur `j − d` print karo, ya agar aisa koi din nahi to `-1`. `n` 120000 tak hai, to poora kaam lagbhag `O(n log n)` hona chahiye.**

```text
Input          Output
6 2            3 1 3 -1 1 -1
3 1 4 6 2 7
```

Din 1 (level 3) ko 5 se upar level chahiye: din 4 (level 6), 3 din baad. Din 2 (level 1) ko 3 se upar: din 3. Din 3 (level 4) ko 6 se upar: din 4 par theek 6 hai, jo surakshit hai, to jawab din 6 hai. Din 4 (level 6) ko 8 se upar: kabhi nahi. Din 5 (level 2) ko 4 se upar: din 6. Din 6 ke baad koi din nahi.

## Samasya samjho

Ye revision problem hai, to code se pehle auzaaron ke naam lete hain. Kahani me do signals hain.

Pehla signal hai **"pehla baad wala din jab level … se upar ho"**. Ye lesson ki "agla bada" wali row hai: ek **monotonic stack**. `c = 0` ke saath ye bilkul classic "next greater element" hai: har din ke liye pehla baad wala din jo strictly ooncha ho.

Doosra signal hai **dheel `c`**. Hume jo din chahiye wo din `d` se ooncha agla din nahi, balki `a[d] + c` se ooncha agla din hai, ek bar jo din `d` ke apne level se **upar** hai. Classic stack loop har us din ko pop karta hai jo din `d` se ooncha nahi, aur phir top padhta hai. Wo top `a[d]` se ooncha agla din hai, jo ab bhi `a[d] + c` se neeche ho sakta hai. To ek pop-aur-padho kaafi nahi. Hum stack ko bilkul classic loop jaisa rakhenge, aur phir **uske andar dhoondhenge**. Kyunki stack par levels sorted hain, wo dhoondhna ek **binary search** hai.

> **Note:** Do alag chapters ke do auzaar, jude hue: is module ka monotonic stack, aur searching module ka binary search. Stack candidates ki ek chhoti sorted list deta hai; binary search `O(log n)` me sahi wala chunta hai.

Statement ko uske **mukhya hisson** me todte hain:

- Hume **har din** ek jawab chahiye, kul `n` jawab.
- Sirf **baad ke** din ginte hain: `j > d`.
- Khatra `c` se **strictly zyada** upar hai: `a[j] > a[d] + c`. `a[d] + c` ke barabar surakshit hai.
- Jawab **dinon ki ginti** hai, `j − d`, khud din nahi.
- Record me khatre ka koi din nahi: **`-1`**.

Kisi logic se pehle, function ka dhaancha likhte hain:

```cpp
vector<int> daysToDanger(a, c) {
    // st: a stack of days, built from the right like the classic next-greater loop
    // for d from n - 1 down to 0:
    //     binary search st for the day closest to the top with a[day] > a[d] + c
    //     ans[d] = that day - d, or -1
    //     pop days not higher than a[d], push d
    // return ans
}
```

### Input ke baare me sawaal

- Kya `c` 0 ho sakta hai? **Haan.** Tab ye saada next-greater sawaal hai.
- Kya levels repeat ho sakte hain? **Haan.** Same level wala baad ka din ooncha nahi hai.
- Kya `c` record ki har badhat se bada ho sakta hai? **Haan.** Tab har jawab `-1` hai.
- `n` kitna bada hai? **120000 tak.** Levels aur `c` **200000 tak** hain.

### Output ke baare me sawaal

- Ek line? **Haan**, spaces se alag `n` numbers.
- Sabse chhota mumkin jawab? **1**, theek agla din. `0` kabhi jawab nahi.
- Aakhri din? **Hamesha `-1`**: koi baad ka din nahi.

> **Note:** "Kitne din baad" aur "kaunsa din" me `d` ka antar hai. Code me 0-based indexes theek hain, kyunki do indexes ka antar dono numbering me same hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
c = 2: 3 1 4 6 2 7   ->  3 1 3 -1 1 -1
```

**Kyun ye example?** Ye pehla sample hai. Din 3 (level 4, bar 6) ko din 4 milta hai jiska level **theek 6** hai, jo surakshit hai, aur uska jawab din 6 hai. Din 1 (bar 5) din 3 (level 4) ko chhod deta hai, jo din 1 se ooncha hai par uske bar se upar nahi. To jawab bas "agla ooncha din" nahi hai.

```text
c = 0: 5 5 4 5 6   ->  4 3 1 1 -1
```

**Kyun ye example?** Ye doosra sample hai, bina dheel ke. Din 1 aur din 2 dono ka level 5 hai, aur din 4 ka baad wala 5 ooncha **nahi**, to dono din 5 ka intezaar karte hain. Din 3 (level 4) ko din 4 bachata hai. `c = 0` ke saath ye classic next-greater sawaal hai.

```text
c = 2: 1 2 4   ->  2 -1 -1
```

**Kyun ye example?** Din 2 (level 2, bar 4) kabhi 4 se upar level nahi dekhta, to uska jawab `-1` hai. Par din 1 (bar 3) ko din 3, level 4, chahiye. Jo program din 2 ke oonche bar par kaam karte hue din 3 ko phenk de, wo din 1 ka jawab kho chuka hai. Ye chhota case sabse lubhaane wale shortcut ko todta hai.

Kuch observations:

- Agar `d < k < j` aur `a[k] ≥ a[j]`, to din `j` din `d` ka jawab **kabhi** nahi ho sakta. Agar `a[j]` bar se upar hai, to `a[k]` bhi hai, aur `k` pehle aata hai. To har `d` ke liye sirf wo din jawab ho sakte hain jo **`d` aur apne beech ke har din se oonche** hain.
- Wo din, `d + 1` se shuru karke, ek chain banate hain: `d + 1`, phir usse ooncha agla din, phir usse ooncha agla, aur aise hi. Har ek pichhle se strictly ooncha hai.
- Right se bana classic monotonic stack, din `d + 1` push karne ke baad, theek yahi chain rakhta hai.
- Chain par levels strictly **badhte** hain. To "kya level bar se upar hai?" chain ke pehle hisse ke liye false aur baaki ke liye true hai. Ye binary search ke liye ekdum sahi aakaar hai.

### Brute force

Seedha idea: har din `d` se aage chalo jab tak koi din bar se upar na ho.

```python
for d in range(n):
    w = -1
    for j in range(d + 1, n):
        if a[j] > a[d] + c:
            w = j - d
            break
    ans.append(w)
```

Ye sahi hai, aur testing ke liye hamara judge hai. Par jab nadi hafton tak utarti hai, zyaadatar bar kabhi nahi chhue jaate, aur har chaal record ke aakhir tak jaati hai. Ye `n²/2` hai, 120000 dinon ke liye lagbhag `7 · 10^9` steps. Bahut dheema.

### Optimal

Hum dono auzaaron ko ek right se left pass me jodte hain.

**Stack.** Dinon ko right se left jao. Dinon ka ek stack `st` rakho. Din `d` sambhaalne se pehle stack din `d + 1` se shuru hone wali chain rakhta hai: top par `d + 1`, uske neeche `d + 1` se ooncha agla din, aur aise hi bottom tak. To levels bottom se top tak **strictly girte** hain.

Din `d` ka jawab dene ke baad hum stack ko classic tareeke se update karte hain: har wo din pop karo jiska level `a[d]` se **ooncha nahi**, phir `d` push karo. Ab stack `d` se shuru hone wali chain hai: pop hue din kabhi `d` ke ya uske left ke kisi din ke agle oonche din nahi ho sakte, kyunki `d` kam se kam utna ooncha hai aur pehle aata hai.

**Search.** Din `d` ka jawab dene ke liye `bar = a[d] + c` lo. `d` push karne se pehle ka stack dekho. Uske levels, bottom `st[0]` se top tak, strictly girte hain. To "level > bar" `st[0], st[1], …, st[p]` ke liye true aur uske upar false hai, kisi `p` ke liye (ya kisi entry ke liye nahi). Jawab `st[p]` hai: top ke sabse paas ka chain din jo bar se upar hai. `p` hum binary search se dhoondhte hain.

```python
for d in range(n - 1, -1, -1):
    limit = a[d] + c
    lo, hi, best = 0, len(st) - 1, -1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[st[mid]] > limit:
            best = mid
            lo = mid + 1
        else:
            hi = mid - 1
    ans[d] = st[best] - d if best >= 0 else -1
    while st and a[st[-1]] <= a[d]:
        st.pop()
    st.append(d)
```

Pops aur push ke baad stack `d` se shuru hone wali chain kyun hai? Update se pehle wo `d + 1` ki chain hai, ek step baad ke usi tark se. `d` ki chain `d` se shuru hoti hai aur phir `a[d]` se oonche agle din se aage badhti hai. `d + 1` ki chain ka har din jo `a[d]` se ooncha nahi, us niyam se chhoot jaata hai, aur wo theek top ke wo din hain jinhe hum pop karte hain, kyunki neeche jaate hue chain badhti hai. `a[d]` se ooncha pehla chain din `d` ka agla ooncha din hai, aur wahan se dono chains same hain. To pop karo, phir `d` push karo, aur invariant phir sach hai.

Binary search ki disha par dhyaan do. Hume **aakhri** index (top ke sabse paas) chahiye jahan test true hai, to true test par hum `mid` save karte hain aur `lo` ko upar le jaate hain.

Jawab chain par kyun hai? `j` ko din `d` ka sahi jawab maano: `d` ke baad bar se upar pehla din. `d` aur `j` ke beech ka har din bar par ya usse neeche hai. `d + 1` se chain par chalo. Agar ek chain din `k` `j` se pehle hai, to uska level bar par ya neeche hai, to wo `a[j]` se neecha hai. Tab `k` se ooncha agla din `j` se der se nahi aata, kyunki `j` khud ooncha hai. To chain kabhi `j` ko laangh nahi sakti: wo step by step aage badhti hai aur theek `j` par utarni hi chahiye. Aur `j` se pehle ka har chain din bar par ya neeche hai, to `j` top ke sabse paas ka chain din hai jo usse upar hai.

> **Note:** Saboot sirf ek baat use karta hai: jis din se pehle koi ooncha-ya-barabar din hai, wo kabhi "bar se upar pehla din" nahi ho sakta. Yahi baat classic next-greater stack ko sahi banati hai. Dheel `c` sirf ye badalti hai ki hum kaunsa chain din chunte hain.

Ab pehla sample haath se chalate hain, `c = 2`, din 1 se 6 par levels `3 1 4 6 2 7`. Stack ko bottom pehle likhte hain, dinon ki tarah, unke level brackets me:

```text
day  level  bar  stack before (bottom..top)        search                         answer  stack after
6    7      9    []                                 nothing                        -1      [6(7)]
5    2      4    [6(7)]                             7 > 4: day 6                    1      [6(7), 5(2)]
4    6      8    [6(7), 5(2)]                       7 > 8? no: none                -1      [6(7), 4(6)]
3    4      6    [6(7), 4(6)]                       7 > 6 yes, 6 > 6 no: day 6      3      [6(7), 4(6), 3(4)]
2    1      3    [6(7), 4(6), 3(4)]                 all above 3: top, day 3         1      [6(7), 4(6), 3(4), 2(1)]
1    3      5    [6(7), 4(6), 3(4), 2(1)]           7, 6 above; 4 not: day 4        3      [6(7), 4(6), 3(4), 1(3)]
```

Din 4 ki row padho: stack `6(7), 5(2)` tha, aur din 4 din 5 ko pop karta hai (level 2 6 se ooncha nahi) par din 6 ko rakhta hai. Din 3 ki row binary search ko kaam karte dikhati hai: top din, 4, ka level theek 6 hai, jo bar se upar nahi, to search neeche din 6 tak jaata hai. Aur din 1 ki row me akela classic loop din 3 (agla ooncha din) jawab deta, par din 3 ka level 4 bar 5 se upar nahi, aur search din 4 dhoondhta hai.

Din ke kram me jawab `3 1 3 -1 1 -1` hain.

Ek binary search par dheere chalte hain, din 1 wala. Stack `[6(7), 4(6), 3(4), 2(1)]` hai, to `lo = 0` aur `hi = 3`, aur bar 5 hai. Pehle `mid = 1`, din 4 level 6 ke saath: 5 se upar, to `best = 1` aur `lo = 2`. Phir `mid = 2`, din 3 level 4 ke saath: upar nahi, to `hi = 1`. Ab `lo > hi` aur loop `best = 1` ke saath rukta hai: din 4, aur jawab `4 − 1 = 3` hai. Chain par chalne ki jagah do jhaank.

Ab doosra sample, `c = 0`, levels `5 5 4 5 6`:

```text
day  level  bar  stack before            search            answer  stack after
5    6      6    []                       nothing           -1      [5(6)]
4    5      5    [5(6)]                   6 > 5: day 5       1      [5(6), 4(5)]
3    4      4    [5(6), 4(5)]             top 5 > 4: day 4   1      [5(6), 4(5), 3(4)]
2    5      5    [5(6), 4(5), 3(4)]       6 yes, 5 no: day 5 3      [5(6), 2(5)]
1    5      5    [5(6), 2(5)]             6 yes, 5 no: day 5 4      [5(6), 1(5)]
```

`c = 0` ke saath jawab hamesha pops ke baad ka top hai, to search wahi paata hai jo classic loop paata. Din 2 dekho: wo din 3 (level 4) **aur din 4 (level 5) bhi** pop karta hai, kyunki barabar level ooncha nahi. Yahi pop loop ka `<=` hai.

Aakhir me teesra example, `c = 2`, levels `1 2 4`, bar tak pop karne wale shortcut ke saath-saath:

```text
day  bar  correct stack before  correct answer   shortcut stack before  shortcut pops   shortcut answer
3    6    []                    -1               []                     nothing         -1
2    4    [3(4)]                -1 (4 is not >4) [3(4)]                 pops 3 (4<=4)   -1
1    3    [3(4), 2(2)]          day 3: 2         [2(2)]                 pops 2 (2<=3)   -1
```

Din 2 par dono programs sahmat hain, par shortcut din 3 ko pehle hi phenk chuka hai. Jab din 1 apne neeche bar ke saath poochta hai, din 3 ja chuka hai. Sahi stack ne din 2 par kuch pop nahi kiya, kyunki din 3 din 2 ke **level** se ooncha hai, aur pops sirf yahi dekhte hain.

> **Note:** Pop ki shart `a[top] <= a[d]` aur search ka test `a[day] > bar` do alag comparisons hain jinke do alag kaam hain. Pehla chain ko strictly badhta rakhta hai; doosra statement ka "`c` se zyada" lagata hai. Inhe mila dena yahan ke zyaadatar galat jawabon ki jad hai.

Kai aur plan dimaag me aate hain.

**Maxima ki sparse table.** Ek table banao jo kisi bhi range ka maximum `O(1)` me de, phir pehle `j` ke liye binary search karo jahan `max(a[d+1..j]) > bar`. Ye bhi `O(n log n)` hai, aur sahi. Par isme `n log n` memory aur zyada code lagta hai. Stack sirf kaam ke din rakhta hai.

**Ek heap, left se right.** Left se chalo aur har us din ko jo abhi apne khatre ke din ka intezaar kar raha hai, uske bar se keyed min-heap me rakho. Jab din `j` aata hai, har intezaar karte din ko pop karo jiska bar `a[j]` se neeche hai: `j` unka jawab hai. Ye bhi `O(n log n)` hai, aur achha idea hai, par heaps is module ka hissa nahi, aur stack wale hal ko koi extra structure nahi chahiye.

**Bar ke saath classic loop.** Ye lubhaane wala shortcut hai: jab tak `a[top] <= a[d] + c` pop karo, phir top jawab hai. Ye `c = 0` ke liye chalta hai, aur `c > 0` ke liye fail hota hai, jaise teesra example dikhata hai. Ye neeche galat mod 2 hai.

Ab galat mod. Har ek wo galti hai jo learners sach me karte hain.

**Galat mod 1: har din se aage chalna.** Ye brute force hai, C++ me. Ye sahi hai aur saare chhote tests paas karta hai. Hamare anti test par nadi lambe samay tak utarti hai, lagbhag har jawab `-1` hai, aur har chaal aakhir tak jaati hai: lagbhag `7 · 10^9` steps, time limit ka teen guna. **Seekh: har din ke liye poocha gaya "pehla baad wala din jo …" monotonic stack ka signal hai. Har din ek chaal `O(n²)` hai jab jawab door ho ya na ho.**

**Galat mod 2: bar tak pop karna.** Koi classic loop me bar daal deta hai: `while a[top] <= a[d] + c: pop`. `c = 0` ke liye ye sahi hai. `c > 0` ke liye ye aise din pop karta hai jo **is** din ke bar se upar nahi par neeche bar wale pehle ke din ka jawab hain. Teesre example me din 2 din 3 ko pop karta hai, aur din 1 phir 2 ki jagah `-1` print karta hai. **Seekh: stack ko `c` par nirbhar nahi hona chahiye. Level se pop karo, bar se search karo.**

**Galat mod 3: `>` ki jagah `>=`.** Koi theek `a[d] + c` ke level ko khatra maanta hai. Pehle sample me din 3 ko tab 3 ki jagah 1 (din 4, level 6) milta hai. **Seekh: "`c` se zyada upar" `>` hai. Theek `c` ki badhat test karo.**

**Galat mod 4: sabse door wala candidate.** Koi sirf stack ka bottom check karta hai, chain ka sabse ooncha din, kyunki "agar koi din bar se upar hai, to bottom wala bhi hai". Ye sach hai, par bottom aisa **sabse door** wala din hai, pehla nahi. Pehle sample me din 1 ko 3 ki jagah 5 (din 6) milta hai. **Seekh: chain par top ke paas matlab pehle. Hume aakhri true index chahiye, pehla nahi.**

**Galat mod 5: chain ko search karne ki jagah us par chalna.** Koi sahi stack banata hai, phir top se tab tak chalta hai jab tak koi level bar se upar na ho. Ye sahi hai, aur zyaadatar tests par tez hai. Par jab nadi har din thodi badhti hai aur `c` bada hai, chain me lagbhag har baad ka din hota hai, aur har chaal hazaaron dinon se guzarti hai. Hamare anti test par ye arabon steps hain, Java me time limit ka kai guna. **Seekh: jab list sorted ho aur tumhe "pehla jo test paas kare" chahiye, to binary search use karo, chahe list stack se aayi ho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum **right** se jaate hain (`d` `n − 1` se neeche `0` tak)? Haan.
- Kya hum `d` push karne se **pehle** search karte hain, taaki stack `d + 1` ki chain ho? Haan.
- Kya search test `a[st[mid]] > a[d] + c` strict hai? Haan.
- Kya true test `lo` ko upar le jaata hai, taaki hume **top ke sabse paas** ka index mile? Haan.
- Kya pop test `a[top] <= a[d]` hai, bina `c` ke? Haan.
- Kya jawab `st[best] − d` hai, aur `-1` jab `best` `-1` rahe? Haan.
- Java me kya stack ek `int` array hai `top` index ke saath? Haan, koi boxing nahi.
- Kya `a[d] + c` bina overflow ke nikalta hai? Levels aur `c` zyada se zyada 200000 hain, to bar `int` me aata hai; references phir bhi 64 bits use karte hain, jiska koi kharcha nahi.
- C++ me kya `mid` chhote `int`s par `(lo + hi) / 2` se nikalta hai? Haan, dono 120000 se neeche hain. Aam binary search me `lo + (hi − lo) / 2` surakshit aadat hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Pehle sample par code ko step by step dekhte hain. Har din do frames banata hai: binary search se mila jawab, aur pops aur push ke baad ka stack.

[[visual:ghat-rope-dry-run]]

### Time complexity kya hai?

Har din ek baar push aur zyada se zyada ek baar pop hota hai, to saare pop loops milkar `O(n)` lete hain. Har din zyada se zyada `n` dinon ke stack par ek binary search bhi karta hai: `O(log n)`. Time complexity `O(n log n)` hai. Brute force `O(n²)` hai, aur chain par chalna bhi worst case me `O(n²)` hai.

### Space complexity kya hai?

Stack aur jawab: `O(n)`.

### Dilchasp observations

- Din `d` push karne ke baad ka stack `d` se shuru hone wali "agle oonche dinon" ki chain hai. Ye wahi stack hai jo classic next-greater loop banata hai; hum bas usme se zyada padhte hain.
- `c = 0` ke saath binary search hamesha pops ke baad stack ke top par utarta hai, to code classic loop ban jaata hai. Dheel hi search ko zaroori banati hai.
- Ek din ka jawab chain me **door** ho sakta hai, chain lambi hone par bhi. Isiliye chalna dheema hai aur binary search nahi: har din ka kaam chain ki lambai ke `log` par nirbhar hai, jawab par nahi.
- Bada `c` kabhi jawab ko pehle nahi karta. Agar din `j` `a[d] + c` se upar hai, to wo har chhote `c'` ke liye `a[d] + c'` se bhi upar hai. To ek tay din ke liye `c` badhne par jawab sirf baad me (ya `-1` par) jaata hai.
- Aakhri din hamesha `-1` print karta hai, aur jo din apne baad ke sab se ooncha hai wo bhi har `c` ke liye `-1` print karta hai.
- Stack lamba ho sakta hai, `n` din tak jab nadi har din badhe, aur chhota bhi, ek din jab wo har din utre. Binary search ko fark nahi padta: wo stack ki jo bhi lambai ho uske `log` ka kharcha karta hai. Amortized pops aur logarithmic search ek loop me do alag tarah ke kharche hain, aur total unhe jodta hai: pops ke liye `O(n)` plus searches ke liye `O(n log n)`.

### Khud kaise test karein

Brute force ko judge banao aur bahut saare chhote random cases par compare karo: 30 tak din, kuch values se levels taaki barabar levels aur theek `c` ki badhat aam hon, aur `c` 0 se kuch units tak. Teesra example haath se jodo, aur kuch aise cases jahan `c` har badhat se bada ho, taaki har jawab `-1` ho. Speed ke liye do bade aakaar try karo: poore record me utarti nadi (sab `-1`, aage chalne ka bura case) aur har din 1 badhti nadi bade `c` ke saath (chain par chalne ka bura case).

### Aam galtiyan

- Har din se aage chalna.
- Pop loop me `c` daalna.
- Bar ke khilaaf `>` ki jagah `>=`.
- Top ke sabse paas wale ki jagah stack ka bottom, ya pehla true index lena.
- `d` push karne ke baad search karna, jisse din `d` khud apna candidate ban jaata hai.
- Chain ko binary search karne ki jagah us par chalna.
- `j − d` ki jagah din number `j` print karna.

### Hamare tests kaun se edge cases check karte hain

Ek din (`-1`); repeat levels ke saath `c = 0`; theek `c` ki badhat; utarti nadi jahan har jawab `-1` hai; har din 1 badhti nadi, record ke aadhe aur poori range jitne `c` ke saath; sirf kuch values se levels; teesra example, jahan ek ooncha bar pehle ke din ka candidate nahi mitana chahiye; aur kai aakaaron me 120000 din.

### Interview follow-ups

- "Sirf kuch dinon ka jawab do, queries ki tarah diye gaye." Queries ko din se right se left sort karo, aur pass ke pahunchne par har ek ka jawab do. Wahi stack aur search kaam karte hain.
- "Har query ke liye bar ek tay oonchai `h` hai, `a[d] + c` nahi." Tab query `(d, h)` ka jawab `d + 1` ki chain par usi binary search se milta hai. Bar ko `a[d]` se upar hona zaroori nahi: saboot ne ye kabhi use nahi kiya.
- "Pehla baad wala din dhoondho jo `a[d] − c` se **neecha** ho." Har comparison ulta karo: chain agle neeche dinon ki ban jaati hai, aur us par levels girte hain.
- "Baad ke dinon ki jagah pichhle dinon ke liye jawab do." Wahi pass left se right chalao.
- "Har naav ki apni dheel `c[d]` hai." Bar ke alawa kuch nahi badalta, `a[d] + c[d]`. Stack ne kabhi `c` ko dekha hi nahi, to stack wahi hai.
- "Levels roz ek aate hain, aur naav waale jawab jaldi se jaldi chahte hain." Tab tum right se nahi ja sakte. Intezaar karte dinon ko unke bar se ek heap me rakho, jaise upar heap wale plan me.

**Seekh: jab sawaal "bar se upar pehla baad wala item" poochhe, aur bar item ki apni value se alag ho, to classic next-greater stack banao aur uske andar binary search karo. Stack sirf wo items rakhta hai jo kabhi pehle ho sakte hain, sorted kram me, to search `O(log n)` hai aur poora pass `O(n log n)`.**
