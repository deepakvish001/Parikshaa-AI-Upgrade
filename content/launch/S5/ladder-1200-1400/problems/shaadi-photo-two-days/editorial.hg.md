## Samasya

**Rishtedaar `i` din `a[i]` se din `b[i]` tak rukta hai, dono shaamil, aur `a[i] < b[i]`. Photographer jis din aata hai us din maujood sabki photo leta hai. Sabse kam din print karo jitne din use aana padega taaki har rishtedaar ki photo kam se kam 2 alag dinon par ho. `5 · 10^4` rishtedaar tak, din `10^6` tak.**

```text
Input      Output
6          5
1 3
1 4
2 5
3 6
5 7
7 8
```

Din `2, 3, 6, 7, 8` par aana chalta hai: stay `1 3` ko din 2 aur 3 milte hain, `1 4` aur `2 5` ko 2 aur 3, `3 6` ko 3 aur 6, `5 7` ko 6 aur 7, aur `7 8` ko 7 aur 8. 4 dinon wala koi plan nahi chalta.

## Samasya samjho

Seedhe code par mat koodo. Ye ladder problem hai, to pehle pata lagate hain ki ye kis tarah ki problem hai. Hamare paas **intervals** (stays) hain, aur hum **points** (photo din) chunte hain taaki har interval me kaafi points hon, kam se kam points use karke. Ye line par **points se covering** ki problem hai. Har interval me ek point ho to ye mashhoor "fewest arrows" greedy hai; yahan har interval ko **do** points chahiye, aur ye chhota sa badlaav do naye jaal laata hai.

> **Note:** Interview me har "sabse kam points chuno taaki har interval ko kaafi mil jaayein" wale sawaal par pehle poochho: "kya dono ends shaamil hain?", "kya koi interval itna chhota ho sakta hai ki zaroori points na samaayein?" aur "kya do same intervals ko alag points chahiye?". Yahan: haan, nahi (har stay kam se kam 2 din ka hai), aur nahi: ek din maujood sabke liye ginta hai.

Statement ko uske **key parts** me todte hain:

- Stay poore dinon ka ek band interval `[a, b]` hai, `a < b` ke saath, to usme kam se kam 2 din hain.
- Photo din `d` **har us stay ke liye ginta hai** jisme `a ≤ d ≤ b`.
- Har stay ko apne andar **kam se kam 2 alag** photo din chahiye.
- Hum sabse achhe plan ke photo dinon ki sirf **ginti** print karte hain.

Koi bhi logic se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def fewest_photo_days(stays):
    # stays: list of (a, b): days a .. b, both included, a < b
    # return the fewest days such that every stay contains at least 2 of them
    ...
```

Andar kya jaayega, abhi nahi pata. Par input, output aur size pata hai.

### Input ke baare me sawaal

- Kitne stays? **1 se `5 · 10^4`.**
- Din kitne bade? **1 se `10^6`.**
- Kya har stay kam se kam 2 din lamba hai? **Haan**, `a < b`. To 2 photo din hamesha samaa jaate hain.
- Kya stays barabar, nested ya door-door ho sakte hain? **Haan**, ye sab.
- Kya stays sorted hain? **Nahi.**

### Method ke baare me sawaal

- Kya dinon ka har set try kar sakte hain? **Nahi.** 30 candidate din bhi `2^30` sets banaate hain.
- Kya koi order hai jisme ek simple niyam chal jaaye? **Haan.** **Aakhri din** se sort karna point covers ka classic order hai: jo stay pehle khatam hoti hai wo sabse urgent hai, kyunki uske paas sabse kam jagah hai.
- Naya photo din kahan jaaye? Urgent stay ke andar **jitna der se ho sake**, kyunki der wala din baad me khatam hone wali zyada stays ke andar hota hai.

### Output ke baare me sawaal

- Answer kitna bada ho sakta hai? Zyada se zyada `2n`, jab saari stays door-door hon: `10^5` tak. Int me aa jaata hai.
- Kya answer 2 ho sakta hai? **Haan**, jab dinon ka ek pair har stay ke andar ho.

### Kaunsa tool aur kyun

Clue words the "intervals", "sabse kam points chuno" aur "har interval ko kam se kam ... milna chahiye". Ye **right end se sorted intervals par greedy** hai. Ek **exchange argument** kehta hai ki chuna hua point right ki taraf khiskaana, jab tak wo current interval ke andar rahe, kisi baad ke interval ko nuksaan nahi karta. Heap ya stack ki zaroorat nahi, kyunki sort ke baad hum sirf **do sabse naye** chune din dekhte hain. Tool hai **sorting plus greedy sweep**, saavdhaan tie order ke saath.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
stays 1 4, 2 3, 3 4                  ->  3
```

**Kyun ye example?** Agar hum **pehle** din se sort karein, to stay `1 4` pehle aati hai, aur greedy usme din 3 aur 4 rakhta hai. Phir `2 3` dekhti hai ki uska pehla din 2 din 3 ke baad nahi hai aur maan leti hai ki uske paas pehle se do photo din hain, par din 4 uske ant ke baad hai: uske paas sirf din 3 hai. Wo version `2` print karta hai, jo namumkin hai: `2 3` aur `3 4` sirf din 3 share karti hain, to dono ko milakar kam se kam 3 din chahiye. **Aakhri** din se sort karne par `2 3` pehle sambhalti hai aur wahan din 2 aur 3 rakhe jaate hain; phir `3 4` din 4 jodti hai; `1 4` ke paas pehle se 2, 3 aur 4 hain. Teen din.

```text
stays 1 2, 2 4, 3 4, 4 5             ->  5
```

**Kyun ye example?** Do stays din 4 par khatam hoti hain. Agar lambi wali, `2 4`, pehle sambhale, to uske paas pehle se din 2 hai aur wo din 4 jodti hai. Phir `3 4` ke paas sirf din 4 hai, aur niyam "aakhri din jodo" din 4 **dobara** jodta hai: ginti 4 din kehti hai, par asli din `1, 2, 4` hain, aur `3 4` ki sirf ek photo hai. Aakhri din me tie par **chhoti** stay (der wala pehla din) pehle aani chahiye. Tab `3 4` ko din 3 aur 4 milte hain, `2 4` pehle se khush hai, aur `4 5` din 5 jodti hai: paanch din.

```text
stays 10 11, 1 2, 1 100              ->  4
```

**Kyun ye example?** Ye doosra sample hai. Door-door ki chhoti stays ko apne pairs chahiye, din `1 2` aur `10 11`. Lambi stay `1 100` me pehle se chaaron hain. Lambi stay tab sasti padti hai jab uske andar ki chhoti stays pehle sambhaali jaayein.

```text
stays 1 5, 1 5, 1 5                  ->  2
```

**Kyun ye example?** Barabar stays photo din share karti hain. Do din, `4` aur `5`, teeno ke liye kaafi hain. Jo solution har rishtedaar ko alag maanta hai wo 6 print karta hai.

Jo dikha wo likh lete hain:

- Stays ko **aakhri din** se sort karo, aur barabar aakhri din par **pehle din se, sabse der wala pehle**.
- Us order me stays par chalo. Ab tak chuna har din current aakhri din `b` se `≤` hai, kyunki wo kisi pehle ki stay me chuna gaya jo der se khatam nahi hui.
- To current stay ke andar ke chune din theek wahi chune din hain jo `≥ a` hain. Kyunki chune din sirf badhte hain, hume sirf **do sabse bade** chahiye: unhe `p1 < p2` kaho.
  - `a ≤ p1`: dono andar hain. Kuch nahi karna.
  - `p1 < a ≤ p2`: sirf `p2` andar hai. Aakhri din `b` jodo.
  - `a > p2`: koi andar nahi. Aakhri do din `b − 1` aur `b` jodo.

"Jitna der se ho sake" sahi kyun hai: maan lo kisi best plan me current stay ke andar ek zaroori din `x` hai, par `x < b`. Har baad ki stay `b` ya uske baad khatam hoti hai. Agar baad ki stay me `x` hai, to wo `x` par ya usse pehle shuru hoti hai, to usme `b` bhi hai. To `x` ko `b` se (ya doosre din ke liye `b − 1` se) badalna har baad ki stay ko utna hi khush rakhta hai, aur current stay ko bhi. Ye swap dohraane se koi bhi best plan bina din jode greedy plan ban jaata hai. Yahi **exchange argument** hai.

### Brute force

Pehla sahi idea dinon ka har set try karta hai, chhote sets pehle, aur pehle chalne wale set par rukta hai.

```python
def fewest_photo_days(stays):
    lo = min(a for a, b in stays)
    hi = max(b for a, b in stays)
    D = hi - lo + 1
    best = None
    for mask in range(1 << D):              # every set of days in lo .. hi
        ok = all(sum(1 for d in range(a, b + 1) if mask >> (d - lo) & 1) >= 2 for a, b in stays)
        if ok and (best is None or bin(mask).count("1") < best):
            best = bin(mask).count("1")
    return best
```

Ye sahi hai, par `2^D` sets try karta hai, jahan `D` dinon ki ginti hai. `10^6` tak ke dinon par ye bekaar hai. Chhote inputs par greedy test karne ke liye phir bhi kaam ka hai.

Ek doosra, tez wrong turn khud greedy hai jo laaparwahi se likha gaya: chune din ek table me mark karo, aur har stay ke liye uske din ek-ek karke chal kar andar ke chune din **gino**. Faisle sahi hain, par ek stay `10^6` din lambi ho sakti hai: `5 · 10^4` lambi stays ke saath ye `5 · 10^10` steps tak hai. Seekh: right end se sorted sweep me chune points bhi sorted hote hain, to aakhri do hi sab kuch batate hain.

### Optimal

```text
sort stays by (b ascending, a descending)
p1 = p2 = -1                      # the two latest chosen days, p1 < p2
days = 0
for (a, b) in stays:
    if a <= p1:   continue                         # two chosen days inside already
    if a <= p2:   p1, p2 = p2, b;      days += 1    # only p2 inside: add day b
    else:         p1, p2 = b - 1, b;   days += 2    # none inside: add days b - 1 and b
return days
```

Tie order duplicate din kaise rokta hai? "Ek andar" wala case din `b` jodta hai, jo naya tabhi hai jab `p2 < b`. Kya `p2` pehle se `b` ho sakta hai? Sirf tab jab same aakhri din `b` wali kisi pehle ki stay ne use chuna ho. Chhoti stay pehle ho, to us pehle wali stay `[a', b]` ka `a' ≥ a` hai. Use sambhaalne ke baad `p1` aur `p2` dono `[a', b]` ke andar hain, to `p1 ≥ a' ≥ a`, aur current stay pehle case, "do andar", me girti hai aur kuch nahi jodti. To is tie order ke saath `p2 == b` kabhi "ek andar" case se nahi milta, aur joda gaya har din naya hai.

Pehla sample haath se chalaate hain, index 0 se. `(b, −a)` se sorted stays `1 3`, `1 4`, `2 5`, `3 6`, `5 7`, `7 8` hain.

| stay | p1 before | p2 before | case | added | p1, p2 after | days |
|---|---|---|---|---|---|---|
| `1 3` | −1 | −1 | none inside | 2, 3 | 2, 3 | 2 |
| `1 4` | 2 | 3 | `1 ≤ 2`: two inside | | 2, 3 | 2 |
| `2 5` | 2 | 3 | `2 ≤ 2`: two inside | | 2, 3 | 2 |
| `3 6` | 2 | 3 | only 3 inside | 6 | 3, 6 | 3 |
| `5 7` | 3 | 6 | only 6 inside | 7 | 6, 7 | 4 |
| `7 8` | 6 | 7 | only 7 inside | 8 | 7, 8 | 5 |

Chune din `2, 3, 6, 7, 8` hain: paanch din. Stay `3 6` dekho: din 3 pehle se andar hai, to use sirf ek aur chahiye, aur wo apna **aakhri** din, 6, leti hai, din 4 nahi. Wo chunaav turant kaam aata hai: din 6 `5 7` ke andar bhi hai.

### Pehle sample ki tasveer

Stays ko dinon ki line par banaate hain, neeche chune din mark karke. Isse "jitna der se ho sake" niyam aasaani se dikhta hai.

```text
day        1  2  3  4  5  6  7  8
1 3        [=====]
1 4        [========]
2 5           [========]
3 6              [========]
5 7                    [=====]
7 8                          [==]
chosen        *  *        *  *  *
```

Har bar me kam se kam do stars hain. Stars chhoti stays `1 3`, `3 6`, `5 7` aur `7 8` ke **right ends** par baithte hain, aur lambi stays `1 4` aur `2 5` ko unke stars muft me milte hain.

### 4 dinon wala plan kyun nahi hai

Greedy 5 kehta hai. Hume kaise pata ki 4 namumkin hai? Teen stays, `1 3`, `5 7` aur `7 8`, dekho, aur aise gino: `1 3` ko din 1 se 3 ke andar 2 din chahiye. Stays `5 7` aur `7 8` milkar din 5 se 8 dhakti hain, aur sirf din 7 share karti hain, to dono ko milakar din 5 se 8 ke andar kam se kam 3 din chahiye. Dinon ke ye do group overlap nahi karte, to kisi bhi plan ko kam se kam `2 + 3 = 5` din chahiye. Haath se aise nikala lower bound sample par greedy answer par bharosa karne ka achha tareeka hai, million random tests par bharosa karne se pehle.

### Ek example par exchange argument

Pehle sample ka koi bhi valid plan lo, jaise din `1, 3, 4, 6, 7, 8`. Greedy order me stays par chalo aur dinon ko right ki taraf khiskaao:

- `1 3` ke liye plan din 1 aur 3 use karta hai. Din 1 ko din 2 par le jao, `1 3` ke andar ka sabse der wala khaali din. Har baad ki stay jisme din 1 tha (`1 4`) usme din 2 bhi hai. Ab plan `2, 3, 4, 6, 7, 8` hai, ab bhi valid.
- `3 6` ke liye plan 3, 4 aur 6 use karta hai. `3 6` ko din 4 nahi chahiye (uske paas 3 aur 6 hain), aur kisi baad ki stay me din 4 nahi hai, to use hata sakte hain (pehle ki stays `1 4` aur `2 5` ke paas pehle se din 2 aur 3 hain). Ab plan `2, 3, 6, 7, 8` hai.

Plan kabhi bada nahi hua, aur theek greedy plan par khatam hua. Exchange argument har valid plan ke liye yahi wada karta hai: tum use hamesha ek-ek din khiskaa kar, bina din jode, greedy wale me badal sakte ho. To greedy plan kisi se bhi bada nahi.

### Length se sort kyun nahi?

Ek aur swabhavik order hai "sabse chhoti stay pehle", kyunki chhoti stays ke paas sabse kam chunaav hai. Ye sahi urgency lagti hai, par hai nahi. Stays `1 3`, `3 5` aur `2 4` lo. Teeno ki length barabar hai, to length order kuch nahi batata ki kaun pehle aaye. Maan lo `3 5` pehle jaati hai aur apne aakhri do din, 4 aur 5, leti hai. Phir `1 3` me inme se koi nahi, aur wo din 2 aur 3 leti hai. Phir `2 4` ke paas pehle se din 2, 3 aur 4 hain. Ye chaar din hain. Par teen din kaafi hain: din `2 3 4` `1 3` ko din 2 aur 3, `3 5` ko din 3 aur 4, aur `2 4` ko teeno dete hain. Right end wala greedy unhe dhoondh leta hai: `1 3` pehle 2 aur 3 leti hai, `2 4` 4 leti hai, aur `3 5` ke paas pehle se 3 aur 4 hain. Stay ki length batati hai ki uske paas kitni jagah hai, par ye nahi ki wo jagah **kahan** hai. Right end batata hai kahan, aur wahi tay karta hai ki ek din kin baad ki stays ki madad kar sakta hai.

### Ek-point wale version se kya badalta hai

"Har stay ki kam se kam 1 photo" ke saath greedy sirf ek number rakhta hai, aakhri chuna din, aur koi tie pareshaani nahi: jis stay me aakhri din pehle se hai wo skip hoti hai, aur koi bhi doosri stay apna aakhri din jodti hai, jo hamesha naya hai. 2 photos maangne se do cheezein judti hain: yaad rakhne ko doosra number, aur "ek andar" wala case, jahan naya din andar wale se alag hona chahiye. Tie order hi wo cheez hai jo naye din ko hamesha alag banata hai. Har greedy ke liye ye achhi aadat hai: jab zaroorat 1 se 2 ho jaaye, wo naya case dhoondho jo pehle nahi tha, aur use ek chhote example par check karo.

## Code likho

Code me plan:

1. Stays padho.
2. Aakhri din ascending se sort karo; barabar aakhri dinon par pehla din descending.
3. Upar jaise `p1`, `p2` aur `days` ke saath sweep karo.
4. `days` print karo.

Har language me kuch details zaroori hain:

- **Comparator.** C++ aur Java me pehle aakhri din compare karo, phir pehle din ulte. Python me key `(b, -a)` dono karti hai. C me `qsort` aise comparator ke saath jo `-1`, `0` ya `1` lautaye (kabhi aisa subtraction nahi jo overflow kare).
- **`p1` aur `p2` ko har din se neeche shuru karo.** Din 1 se shuru hote hain, to `-1` safe hai.
- **Answer int me aata hai**: zyada se zyada `10^5`.
- Na recursion, na heap: ek sort aur ek loop.

### Do numbers kaafi kyun hain: invariant

Sweep ke dauraan ye **invariant** rakho: ab tak sambhaali har stay me kam se kam 2 chune din hain, aur `p1 < p2` do sabse bade chune din hain. Shuru me kuch sambhala nahi gaya aur kuch chuna nahi gaya. Jab stay `[a, b]` aati hai:

- har chuna din `≤ b` hai, kyunki wo kisi aisi stay ka aakhri din (ya aakhri se pehle ka din) chuna gaya jo `b` par ya pehle khatam hoti hai;
- to chuna din `[a, b]` ke andar tabhi hai jab wo `≥ a` ho;
- `≥ a` wale chune din sorted chune dinon ka upar ka hissa hain, to "unme se kam se kam do" ka matlab `p1 ≥ a`, aur "theek ek" ka matlab `p1 < a ≤ p2`.

Step ke baad current stay me do chune din hain, `p1` aur `p2` phir se do sabse bade hain (naye din `b − 1` aur `b`, ya `b`, sab pehle chune kisi bhi din jitne bade hain), aur pehle ki stays ko chhua nahi gaya. To invariant har step ke baad sach rehta hai, aur aakhri `days` ek valid plan ginta hai. Upar wala exchange argument dikhata hai ki koi valid plan isse chhota nahi.

### Teesra wrong turn: hamesha do din jodna

Kuch solutions "do andar nahi" ko "koi andar nahi" maan lete hain aur hamesha `b − 1` aur `b` jodte hain. Ye valid hai, par sabse kam nahi: `1 3` ke baad `3 4` ke liye, stay `3 4` ke paas pehle se din 3 hai, use sirf din 4 chahiye, aur laaparwah version din 3 aur 4 phir jodta hai, 3 ki jagah 4 din ginta hai. Seekh: jodne se pehle gino ki andar pehle se kya hai.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shaadi-dry-run]]

Code par bharosa karne se pehle kuch chhote cases ke expected answers check karte hain. Ye **sanity checks** hain: jaldi wale cases jinka answer bina kisi method ke pata hai.

- Ek stay: `2`.
- Stays jo bilkul overlap nahi karti: har ek ke `2`, to `2n`.
- Stays jinme sabme same do din hain: `2`.
- `1 2`, `2 3`, `3 4`, `4 5` jaisi chain: share hue din madad karte hain. Din `1 2`, phir `3`, phir `4`, phir `5`: answer `5`, jo `n + 1` hai.

### Doosra hand run: doosra sample

Stays `10 11`, `1 2`, `1 100`. `(b, −a)` se sorted: `1 2`, `10 11`, `1 100`.

| stay | p1, p2 before | case | added | p1, p2 after | days |
|---|---|---|---|---|---|
| `1 2` | −1, −1 | none inside | 1, 2 | 1, 2 | 2 |
| `10 11` | 1, 2 | none inside | 10, 11 | 10, 11 | 4 |
| `1 100` | 10, 11 | `1 ≤ 10`: two inside | | 10, 11 | 4 |

Lambi stay aakhir me sambhalti hai, aur tab tak usme chaar photo din ho chuke hote hain. Output `4` hai.

### Code ko khud test karna

1. Dono samples chalao.
2. Bitmask brute force likho aur use apne greedy se kuch sau random tests par compare karo jinme zyada se zyada 8 stays aur 14 tak din hon. Bahut se barabar aakhri dinon aur bahut si chhoti stays wale modes use karo: wo tie-order bugs jaldi pakadte hain.
3. Speed check karne ke liye `5 · 10^4` stays ka ek bada test banao.

### Kitna fast kaafi hai?

| Method | Work for `n = 5 · 10^4` | Time |
|---|---|---|
| dinon ka har set | `2^D` | kabhi nahi |
| greedy jo har stay par chale | `5 · 10^10` tak | kai seconds |
| aakhri do dinon wala greedy | ek sort, `n` steps | kuch ms |

### Contest me clue padhna

Contest me kahani duty par guards, road par sensors, ya timetable me tests ki ho sakti hai. Jo clue wahi rehta hai: **line par intervals, points chuno, har interval ko kam se kam kuch points chahiye, points kam se kam karo**. Jab ye dikhe, right end se sort karo, points right end par rakho, aur phir ties aur pehle se andar maujood points par achhe se socho. Do aur sanket ki greedy safe hai: keemat bas points ki ginti hai (koi weights nahi), aur der se rakha point sirf baad ke intervals ki madad kar sakta hai. Agar points ki alag keemat hoti, to greedy kaafi nahi rehta.

### Time aur space

Time complexity sort ke liye **`O(n log n)`** hai, plus sweep ke liye `O(n)`. Sorted list ke alawa extra space **`O(1)`** hai: do din aur ek counter.

Har stay par chalne wala laaparwah greedy `O(n · D)` hai, jahan `D` dinon ki ginti hai.

### Observations

- **Point covers ke liye right end se sort karo.** Jo stay pehle khatam hoti hai uske paas sabse kam jagah hai, to wo pehle tay karti hai.
- **Points jitna der se ho sake rakho.** Der wala point har us baad ki stay ki seva karta hai jiski pehle wala karta, aur shayad zyada.
- **Sorted points ko list nahi chahiye.** Kyunki chune points badhte order me aate hain, aakhri ek ya do current interval ke baare me sab batate hain.
- **Ties niyam ka hissa hain.** "Kam se kam 2" ke saath barabar right ends par tie order maayne rakhta hai; "kam se kam 1" ke saath nahi. Hamesha poochho ki tie tumhare niyam ke saath kya karta hai.

### Aam galtiyan

- **Pehle din se sort karna.** Ye lambi stay ko uske andar ki chhoti stays se pehle sambhalta hai aur din barbaad karta hai.
- **Tie par lambi stay pehle.** "Din `b` jodo" step pehle se chuna din jod sakta hai, aur ginti valid plan se mel nahi khaati.
- Jab stay ke paas pehle se ek ho tab bhi **hamesha do din jodna**.
- **Stay ke din ek-ek karke chal kar andar ke chune din ginna.** Sahi, par `O(n · D)`. Hamare anti tests me pyaaz jaisi nested `5 · 10^4` stays hain, har ek lagbhag `10^6` din lambi.

### Test kiye gaye edge cases

- Ek stay; theek 2 din ki stays; barabar stays.
- Bahut si stays jo kuch hi dinon par khatam hoti hain, alag pehle dinon ke saath.
- Chhoti stays ke aas-paas lambi stays, aur ek din se overlap karti stays ki chains.
- `10^6` tak ke dinon ke saath `5 · 10^4` stays.

### Interview follow-ups

- **"Har stay `i` ko kam se kam `r[i]` photos chahiye."** Wahi greedy chalta hai: stay ke ant me kami wale din jodo, `b` se neeche, pehle se chune din chhod kar; chune din list me rakho aur `≥ a` wale binary search se gino, kyunki ab do se zyada maayne rakhte hain.
- **"Har stay ki kam se kam 1 photo."** Ye classic arrow problem hai: sirf aakhri chuna din rakho.
- **"Sirf ginti nahi, chune din print karo."** Joda gaya har din record karo; wo badhte order me aate hain.
- **"Photographer weekends par zyada paise leta hai."** Tab dinon ki keemat hai, keemat ab ginti nahi, aur exchange argument toot jaata hai: din ko right khiskaane se wo mehenge din par ja sakta hai. Iske liye alag method chahiye, jaise minimum-cost flow ya dinon par DP.
- **"Din poore numbers nahi balki ghadi par samay hain."** Tab "`b` se pehle ka din" maujood nahi; problem ko niyam chahiye ki do photo samay kitne paas ho sakte hain, aur greedy ko `b − 1` ki jagah wo gap use karna hoga.

**Reflection: intervals ko sabse kam points se dhakne ke liye right end se sweep karo, har naya point jitna der se ho sake rakho, sirf aakhri kuch points rakho, aur exchange argument aur tie order ko apne niyam ki raksha karne do.**
