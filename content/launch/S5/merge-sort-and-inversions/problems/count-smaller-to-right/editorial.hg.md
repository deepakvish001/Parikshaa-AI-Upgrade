## Samasya

**Roll-number ke kram me har student ke liye baad ke wo students gino jinka score strictly kam hai: har `i` ke liye, kitne `j > i` ke liye `a[j] < a[i]`.**

```text
Input          Output
5              3 1 2 0 0
5 2 6 1 3
```

5 apne baad ke 2, 1 aur 3 se upar hai: 3. 2, 1 se upar hai: 1. 6, 1 aur 3 se upar hai: 2. 1 ke baad aur 3 ke baad kuch kam nahi: 0 aur 0.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai "aapko ek total chahiye ya har student ka ek number?" Total do samasya pehle wala inversion count hai; har student ka ek number ek naya tareeka maangta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume roll-number ke kram me `n` scores `a[0..n-1]` milte hain.
- **Har** student ke liye hum **ek number** print karte hain, to output me `n` numbers hain.
- Student `i` apne **baad** ke students (`j > i`) ginta hai, kabhi pehle ke nahi.
- Sirf **strictly kam** score ginte hain. Barabar score nahi.
- Score **negative** ho sakte hain (negative marking).

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
void countSmaller(const vector<int>& a, vector<int>& idx, vector<int>& tmp, vector<int>& cnt, int lo, int hi) {
    // base case: one student, nothing to the right inside this part
    // sort both halves of idx by score, with their own counts (leap of faith)
    // merge: when a left student goes out, add the right students that already went out
}
```

Har line abhi nahi pata. Par ye pata hai ki function kuch nahi lautata: wo `cnt` bharta hai, har student ka ek number, aur `idx` ko score ke hisaab se sorted chhodta hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Jawab ek akela `0` hai.
- Kya scores dohra sakte hain? **Haan**, aur barabar scores nahi gine jaane chahiye.
- Kya scores negative ho sakte hain? **Haan**, `-10^9` tak. Hum unhe sirf compare karte hain, to sign se kuch nahi badalta.
- Kitne students? **`5 · 10^4` tak.**

### Students ke baare me sawaal

- Kya student khud se compare hota hai? **Nahi.** Sirf `j > i`.
- Kya mujhse pehle ka kam score wala student maayne rakhta hai? **Nahi.** Sirf baad ke students ginte hain. Disha sawaal ka hissa hai.
- Agar do students ka score ek ho, to kya unka jawab ek hoga? **Hamesha nahi.** `4 1 4` deta hai `1 0 0`: pehle 4 ke baad 1 hai, doosre 4 ke baad koi nahi.

### Output ke baare me sawaal

- Ek jawab kitna bada? Zyada se zyada `n - 1`, jab baad ka har student kam ho. **Ye `int` me aata hai.**
- Kitne numbers print karne hain? **`n`**, ek line me, roll-number ke kram me.
- Aakhri number kya hai? **Hamesha 0**: aakhri student ke baad koi nahi.
- Saare jawab jud kar kya hote hain? **List ka inversion count**, kyunki har out-of-order jodha `i < j`, `a[i] > a[j]` theek ek baar gina jaata hai, student `i` dwara.

> **Note:** Aakhri jawab ek muft jaanch hai. Apna output jodo aur use us inversion counter se compare karo jis par tumhe bharosa hai. Agar total alag hain, to kuch jode kho gaye ya do baar gine gaye; agar total milte hain par samples fail hote hain, to gintiyan galat students ke paas ja rahi hain.

### Data chunna

Teen arrays, har ek size `n` ka, poora hal uthaate hain. `a` scores rakhta hai aur kabhi nahi badalta. `cnt` har student ka ek jawab rakhta hai aur usme sirf joda jaata hai. `idx` student numbers rakhta hai aur sirf wahi sort hota hai. In bhoomikaon ko alag rakhna hi code ko surakshit banata hai: recursion ke andar kuch bhi ho, `a[s]` hamesha student `s` ka score hai aur `cnt[s]` hamesha student `s` ka jawab.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3 3   ->  0 0
```

**Kyun ye example?** Tie ka niyam apne sabse chhote roop me. Doosra 3 pehle se kam nahi, to pehle student ko 0 milta hai.

```text
30 40 10 20   ->  2 2 0 0
```

**Kyun ye example?** Har ginti beech ke **aar-paar** se aati hai: 30 aur 40 left me hain, 10 aur 20 right me, aur har left student dono right students se upar hai. Halves ke andar kuch bhi kram se bahar nahi.

```text
5 2 6 1 3   ->  3 1 2 0 0
```

**Kyun ye example?** Ye doosra sample hai. Kuch gintiyan half ke andar se aati hain (5 apni hi taraf ke 2 se upar hai) aur kuch aar-paar se. Hum ise haath se chalayenge. Jod `3 + 1 + 2 + 0 + 0 = 6` list ka inversion count hai.

Kuch observations:

- Har out-of-order jodha `(i, j)` **left** student `i` ke jawab me 1 jodta hai. To ye inversion count hai, par har jodhe ke left student ke hisaab se banta hua.
- Pehle ki tarah, jodha ya left half ke andar hai, ya right half ke andar, ya aar-paar. Recursion har half ke andar ke jode sambhaal sakti hai; aar-paar ke jode merge ko sambhaalne hain.
- Aar-paar ke jodon ke liye har left student ko **apna** number chahiye: kitne right students kam hain. Halves ke andar ka kram ab bhi maayne nahi rakhta, to dono halves sort kiye ja sakte hain.
- Merge me us pal ko dekho jab ek **left** student nikalta hai. Jo right students pehle nikal chuke, wo theek wahi right students hain jinka score **kam** hai (tie hota to left student pehle jaata). Wo `j - (mid + 1)` hain.

Aakhri observation hi poori chaal hai. Inversion counter me hum tab ginte the jab **right** number nikalta tha, aur `mid - i + 1`, intezaar karte left numbers, jodte the. Isse total sahi milta hai, par wo ginti ek saath `mid - i + 1` alag left students ki hai. Ab hum doosri taraf se ginte hain: jab ek **left** student nikalta hai, to pehle nikle right students us ek student me jodte hain.

Hume kya chahiye uska recap:

1. Har out-of-order jodha apne **left** student me 1 jodta hai.
2. Half ke andar ke jode: recursion. Aar-paar ke jode: merge.
3. Merge me left student `j - (mid + 1)` ikattha karta hai, pehle nikle right students.

### Brute force

Har student ke liye uske baad sab ko dekho:

```python
cnt = [sum(1 for j in range(i + 1, n) if a[j] < a[i]) for i in range(n)]
```

Sahi hai, aur hamara checker. Par ye `n(n-1)/2` comparisons hai: `5 · 10^4` students ke liye `1.25 · 10^9`. C++ me bhi ye lagbhag ek second hai, aur Java ya Python me kai seconds.

```text
n        scan checks n(n-1)/2    merge steps about n * log2(n)
100      4950                    664
5000     12497500                61439
50000    1249975000              780482
```

Ab complexity ki jaanch.

- `O(n^2)`: scan. Bahut dheema.
- `O(n log n)`: inversion counter ki shakal, agar har merge har left student ko uski aar-paar ginti linear time me de sake. Aakhri observation kehta hai ki de sakta hai.

### Jaal: numbers hilte hain

Pehli swabhaavik koshish inversion counter leti hai, khud scores ko sort karti hai, aur unke bagal me ek `cnt` array rakhti hai:

```python
while i <= mid and j <= hi:
    if a[i] <= a[j]:
        cnt[i] += j - (mid + 1)
        tmp[k] = a[i]
        i += 1
    else:
        tmp[k] = a[j]
        j += 1
    k += 1
```

Doosre sample par ye `3 1 2 0 0` ki jagah `2 2 2 0 0` print karta hai. Kyun? Pehle merges ke baad left hissa `5 2 6`, `2 5 6` ban chuka hai. Sabse upar wale merge me jab 5 nikalta hai, wo array ki **jagah 1** par hai, to code `cnt[1]` me jodta hai, jo **student 2** (score 2) ka jawab-slot hai, student 1 (score 5) ka nahi. Scores hil gaye; jawab-slots nahi hile.

Ye bug dikhna mushkil kyun hai? Do students ki list par ye sahi hai: jab akela merge chalta hai, tab tak kuch hila nahi. Kisi bhi list ke pehle level par bhi ye sahi hai. Ye tabhi galat hota hai jab merge aise hisse par chale jise pehle ka koi merge ulat-pulat kar chuka ho. Chhote haath ke tests aksar ise miss karte hain, isiliye neeche ka stress test 12 students tak ki lists use karta hai.

**Seekh: jab tum sort karte ho, to jagah ke hisaab se rakhi koi bhi cheez apna matlab kho deti hai. Ya to extra data ko values ke saath hilao, ya values ko hilao hi mat.**

Do saaf ilaaj hain:

1. **Jode hilao.** `(score, student)` jode sort karo aur gintiyan student number ke hisaab se rakho. Har merge jodhe ke dono hisse saath hilata hai.
2. **Sirf student numbers hilao.** Scores ko wahin rehne do, aur student numbers ke array `idx` ko unke scores ke hisaab se sort karo. Tab `a[idx[k]]` jagah `k` ka score hai, aur `cnt[idx[k]]` us student ka jawab, student chahe kahin bhi chala gaya ho.

Tulna ke liye ye raha pehla ilaaj. Har item ek jodha hai, aur Python jodon ko pehle score se compare karta hai; barabar scores par bhi hume left taraf ko pehle jaane dena hai, to merge sirf scores compare karta hai:

```python
# items[k] = (score, student); counts are kept by student number
if items[i][0] <= items[j][0]:
    cnt[items[i][1]] += j - (mid + 1)
```

Dono chalte hain. Doosra halka hai: sort hone wala array saadhe integers rakhta hai, aur scores aur gintiyan kabhi nahi hilte. Ye seekhne laayak pattern hai: **jab jawab har element ka ho, to values nahi, indexes sort karo.**

### Optimal

`idx` par merge sort:

- **Base case:** `lo >= hi`. Ek student; is hisse ke andar uske right me koi nahi. Jodne ko kuch nahi.
- **Recursive case:** `mid = (lo + hi) / 2`. **Leap of faith** se dono calls apne halves ke andar ka har jodha `cnt` me jodti hain aur `idx[lo..mid]` aur `idx[mid+1..hi]` ko score ke hisaab se sorted chhodti hain.
- **Combine:** `idx` ke dono halves merge karo, `a[idx[i]]` ko `a[idx[j]]` se compare karke. Jab left student nikle (`<=` par), to `cnt[idx[i]]` me `j - (mid + 1)` jodo. Jab right half khatam ho jaaye, baaki left students leftover loop me nikalte hain; un me se har ek ko bhi `j - (mid + 1)` milta hai, jo ab poora right half hai.

```python
def count_smaller(a, idx, tmp, cnt, lo, hi):
    if lo >= hi:
        return
    mid = (lo + hi) // 2
    count_smaller(a, idx, tmp, cnt, lo, mid)
    count_smaller(a, idx, tmp, cnt, mid + 1, hi)
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[idx[i]] <= a[idx[j]]:
            cnt[idx[i]] += j - (mid + 1)
            tmp[k] = idx[i]
            i += 1
        else:
            tmp[k] = idx[j]
            j += 1
        k += 1
    while i <= mid:
        cnt[idx[i]] += j - (mid + 1)
        tmp[k] = idx[i]
        i += 1
        k += 1
    while j <= hi:
        tmp[k] = idx[j]
        j += 1
        k += 1
    idx[lo:hi + 1] = tmp[lo:hi + 1]
```

`j - (mid + 1)` sahi kyun hai? Jis pal left student `s = idx[i]` nikalta hai, right students `idx[mid+1..j-1]` pehle nikal chuke hote hain. Merge scores ko non-decreasing kram me nikaalta hai, aur barabar scores par left taraf pehle jaati hai. To pehle nikle har right student ka score `< a[s]` hai, aur abhi intezaar karte har right student ka score `>= a[s]` hai. Pehla group theek wahi right students hain jo `s` se kam hain, aur wo sab original list me `s` ke baad hain (right half left half ke baad aata hai).

Chalo ise doosre sample, `5 2 6 1 3`, par haath se chalate hain. Students 1 se 5 numbered hain; `idx` 0-based numbers rakhta hai, par padhne me aasani ke liye hum roll numbers `r1..r5` likhenge.

```text
[0..4]  r1=5 r2=2 r3=6 r4=1 r5=3                mid = 2
├── [0..2]  r1=5 r2=2 r3=6                      mid = 1
│   ├── [0..1]  r1=5 r2=2
│   │   merge [r1=5] + [r2=2]: r2 out first; r1 out in leftover, +1   cnt r1 = 1
│   │   idx part -> r2 r1  (scores 2 5)
│   └── [2..2]  r3=6
│   merge [r2=2 r1=5] + [r3=6]: r2 out +0, r1 out +0; r3 leftover
│   idx part -> r2 r1 r3  (scores 2 5 6)
└── [3..4]  r4=1 r5=3
    merge [r4=1] + [r5=3]: r4 out +0; r5 leftover
    idx part -> r4 r5  (scores 1 3)
merge [r2 r1 r3] + [r4 r5]   (scores 2 5 6 and 1 3)
```

Sabse upar wala merge, step-by-step:

```text
left waiting       right waiting   compare      out    adds to
r2=2 r1=5 r3=6     r4=1 r5=3       2 <= 1? no   r4     -
r2=2 r1=5 r3=6     r5=3            2 <= 3? yes  r2     cnt r2 += 1  (r4 is out)
r1=5 r3=6          r5=3            5 <= 3? no   r5     -
r1=5 r3=6          -               leftover     r1     cnt r1 += 2  (r4, r5 out)
r3=6               -               leftover     r3     cnt r3 += 2  (r4, r5 out)
```

Ye raha har level ke baad `idx`, roll numbers aur unke scores ke saath:

```text
start            r1(5) r2(2) r3(6) r4(1) r5(3)
after [0..1]     r2(2) r1(5) r3(6) r4(1) r5(3)
after [0..2]     r2(2) r1(5) r3(6) r4(1) r5(3)
after [3..4]     r2(2) r1(5) r3(6) r4(1) r5(3)
after [0..4]     r4(1) r2(2) r5(3) r1(5) r3(6)
```

Scores ka array `a` kabhi nahi badalta. Aakhir me `idx` students ko sabse kam score se sabse zyada tak dikhata hai.

Aakhri gintiyan: `r1 = 1 + 2 = 3`, `r2 = 1`, `r3 = 2`, `r4 = 0`, `r5 = 0`. Roll ke kram me print: `3 1 2 0 0`. Do sabse bade jod **leftover loop** me hue: wahan jodna bhoolna ek aam bug hai.

Pehla merge dekho, `[r1=5] + [r2=2]`. Left student r1 main loop ke andar kabhi nahi nikalta; right half pehle khaali hota hai, aur r1 leftover loop me `j - (mid + 1) = 1` ke saath nikalta hai. Wo 1 jodha `(5, 2)` hai, sabse upar wale level ke left hisse ke **andar** ka jodha, jo do level neeche mila.

Example `30 40 10 20` ek aisa merge dikhata hai jahan saari gintiyan leftover loop se aati hain. Dono halves pehle se kram me hain, to neeche ke merges kuch nahi jodte; sabse upar:

```text
left waiting   right waiting   compare       out   adds to
30 40          10 20           30 <= 10? no  10    -
30 40          20              30 <= 20? no  20    -
30 40          -               leftover      30    student 1 += 2
40             -               leftover      40    student 2 += 2
```

Output `2 2 0 0`. Yahan main loop kabhi kisi left student ko nahi nikaalta; leftover loop me jod ke bina jawab saare zero hota.

Ab pehla sample, `4 -2 4 0 -2 1`, jisme ties hain. Iske sabse upar wale merge me left hissa `r2=-2 r1=4 r3=4` sorted hai aur right hissa `r5=-2 r4=0 r6=1`:

```text
left waiting          right waiting        compare        out   adds to
r2=-2 r1=4 r3=4       r5=-2 r4=0 r6=1      -2 <= -2? yes  r2    cnt r2 += 0
r1=4 r3=4             r5=-2 r4=0 r6=1      4 <= -2? no    r5    -
r1=4 r3=4             r4=0 r6=1            4 <= 0? no     r4    -
r1=4 r3=4             r6=1                 4 <= 1? no     r6    -
r1=4 r3=4             -                    leftover       r1    cnt r1 += 3
r3=4                  -                    leftover       r3    cnt r3 += 3
```

Pehli row tie `-2 <= -2` hai: left `-2` (r2) pehle jaata hai aur 0 paata hai, to baad wala barabar `-2` (r5) r2 ke liye nahi ginta. `<=` ki jagah `<` ke saath r5 pehle nikalta aur r2 ko 1 milta, jo galat hai. Neeche ke levels ki gintiyan jodne par (r1 ko `[4] + [-2]` se 1 mila, r4 ko `[0] + [-2]` se 1 mila) `4 0 3 1 0 0` milta hai.

Ye rahe doosre sample ke stack frames kram se, har call kya jodti hai uske saath:

```text
call [0..4]
  call [0..2]
    call [0..1]
      [0..0] base   [1..1] base
    [0..1] merge: r1 +1
      [2..2] base
  [0..2] merge: nothing
    call [3..4]
      [3..3] base   [4..4] base
    [3..4] merge: nothing
[0..4] merge: r2 +1, r1 +2, r3 +2
```

Sabse gehre point par stack me `[0..4]`, `[0..2]`, `[0..1]` aur ek base case hain: chaar frames. `5 · 10^4` students ke liye sabse gehri chain lagbhag 16 frames ki hai.

> **Note:** Function kuch nahi lautata; wo `cnt` me jodta hai. Ye theek hai kyunki har jodha theek ek merge me gina jaata hai: us merge me jahan uske do students pehli baar alag halves me baithte hain. Koi call kabhi ek jodha do baar nahi jodti, to jod seedhe shared array me ja sakte hain.

Kul milakar ye sahi kyun hai? Hisse ki lambai par induction se: lambai 1 ke hisse me koi jodha nahi. Lambe hisse ke liye dono calls apne halves ke andar ka har jodha jodti hain (leap of faith), aur merge har aar-paar jodhe ko uske left student me theek ek baar jodta hai. Hisse ke jode theek inme se ek tarah ke hain, to call ke baad `a[lo..hi]` ke andar ka har jodha apne left student me jud chuka hai.

**Ek aur lubhaane wala idea: jab right student nikle tab gino.** Jab right score nikalta hai, wo intezaar karte saare `mid - i + 1` left students se kam hai, to un me se har ek me 1 jodo. Ye sahi hai, par har step me `mid - i + 1` tak jod lagte hain, aur ulti list par ye phir `O(n^2)` hai. Left-side version har merge me har left student par ek jod karta hai. **Seekh: jab bahut se elements ko ek saath +1 milna ho, to wo pal dhoondho jab har element apna total ek step me ikattha kar sake.**

**Doosra galat raasta: merge me `<`.** `if a[idx[i]] < a[idx[j]]` ke saath barabar right score left wale se pehle nikalta hai aur kam gina jaata hai. `3 3` par output `1 0` ban jaata hai. **Seekh: merge ka tie niyam tay karta hai ki barabar values ginti hain ya nahi. Strictly kam ka matlab hai tie left taraf ko jeetna chahiye.**

**Teesra galat raasta: sirf main loop me jodna.** Agar left half ka leftover loop `j - (mid + 1)` nahi jodta, to har wo left student jo right half se zyada tike, apni ginti kho deta hai. `5 2 6 1 3` par ye neeche r1 ka `+1` aur upar ke `+2` kho deta hai, aur `0 1 0 0 0` print karta hai. **Seekh: leftover loop "sirf copy" nahi hai. Poochho ki har element ne nikalte waqt kya dekha hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya sort hone wala array `idx` hai, shuru me `idx[k] = k` ke saath? Haan.
- Kya merge scores compare karta hai, `a[idx[i]] <= a[idx[j]]`, `<=` ke saath? Haan.
- Kya ginti `cnt[idx[i]]` (student) me judti hai, `cnt[i]` (jagah) me nahi? Haan.
- Kya `j - (mid + 1)` main loop **aur** left leftover loop dono me juda hai? Haan.
- Kya right students ke liye kuch nahi juda? Haan: unki gintiyan un merges se aati hain jahan wo left me hain.
- Kya output student number ke kram me, `cnt[0]` se `cnt[n-1]` tak, print hota hai? Haan.
- Kya `tmp` `main` me ek baar banta hai? Haan.

`cnt` ki values zyada se zyada `n - 1` hain, to yahan har jagah `int` kaafi hai, inversion total ki tarah nahi. Unka **jod** lagbhag `1.25 · 10^9` ho sakta hai, to agar self-check ke liye unhe jodo, to us jod ke liye 64-bit variable lo.

Output me ek line par `5 · 10^4` tak numbers hain. Poori line ek string (ya `StringBuilder`) me banao aur ek baar print karo; flush ke saath number-by-number print karna Java aur Python me dheema hai.

C me `cnt` `calloc` se banta hai, to har ginti zero se shuru hoti hai; `malloc` ke saath gintiyan bachi hui memory se shuru hoti aur jawab kachra hote.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par step-by-step dekhte hain: har baar ek frame jab koi left student nikalta hai aur usse pehle gaye kam scores ikatthe karta hai.

[[visual:smaller-right-dry-run]]

Dekhte waqt do cheezon par nazar rakho. Array `idx` har merge ke baad badalta hai, par `cnt` sirf us student ke slot par badhta hai jo left half chhod raha hai. Aur joda gaya number hamesha `j - (mid + 1)` hai: pehle nikle right students. Leftover loop ke frames me `j` right half ke end ke paar ja chuka hai, to jod poora right half hai.

### Time complexity kya hai?

Ye `n` integers par merge sort hai, har merge me har left student par ek extra jod ke saath. Har level `O(n)` ka hai aur lagbhag 16 levels hain. Time complexity `O(n log n)` hai: `5 · 10^4` students ke liye lagbhag `8 · 10^5` merge steps, scan ke `1.25 · 10^9` checks ke muqable.

### Space complexity kya hai?

`idx`, `tmp` aur `cnt`, har ek `n` integers ka, aur lagbhag 16 stack frames: `O(n)` extra space.

### Dilchasp observations

- Output ka jod inversion count hai. Har student wala version total se kahin zyada jaankari rakhta hai.
- Left taraf se ginna (left element nikalne par `j - (mid + 1)`) aur right taraf se ginna (right element nikalne par `mid - i + 1`) ek hi total dete hain. Sirf left-side version har ginti ek baar me ek element ko deta hai, jo har element ke jawab ke liye chahiye.
- Scores kabhi nahi hilte. `a` bilkul waisa rehta hai jaisa padha; sirf `idx` sort hota hai. Call ke baad `idx` students ki list hai sabse kam score se sabse zyada tak, barabar scores roll ke kram me, kyunki merge stable hai.
- Output ka sabse bada mumkin jod `n(n-1)/2` hai, strictly girti list ke liye, jahan jawab `n - 1, n - 2, ..., 0` hain.
- Ulta sawaal, "kitne **pehle** ke students ka score **zyada** tha?", usi merge se doosri taraf se milta hai: jab right student nikalta hai, to abhi intezaar karte left students, `mid - i + 1`, sab zyada aur sab pehle ke hain. Use `cnt[idx[j]]` me jodo.

### Aam galtiyan

- Scores sort karke gintiyan jagah ke hisaab se rakhna: gintiyan galat students ke paas jaati hain.
- Merge me `<`: barabar scores kam gine jaate hain.
- Left leftover loop me jod bhoolna.
- `cnt[idx[i]]` me `mid - i + 1` jodna: wo intezaar karte left students ki ginti hai, pehle nikle right students ki nahi.
- Recursion ke andar `cnt` reset karna: neeche ke levels ki gintiyan kho jaati hain.
- Har student ke liye right taraf scan karna: sahi, `O(n^2)`.

### Brute force se jaanch

Scan bharosemand checker hai. Dono ko hazaaron chhoti lists par chalao jinke scores chhoti range se hon (har jagah ties) aur lambai 1 se 12. Jagah-ki-jagah-student wala bug lagbhag har us list par turant fail hota hai jahan koi merge kuch hilata hai. `<` wala bug merge ke aar-paar pehle tie par fail hota hai. Leftover wala bug kisi bhi aisi list par fail hota hai jisme jaldi ek bada score ho. Phir ek aisi jaanch jodo jise brute force nahi chahiye: tumhare output ka jod pichhli samasya ke inversion count ke barabar hona chahiye. Ye jaanch bade tests par bhi chalti hai, jahan brute force bahut dheema hai. Ye khoye aur do baar gine jode pakadti hai, par galat student ke paas gayi gintiyan nahi (jagah wala bug total sahi rakhta hai), to ye brute force ki jagah nahi leti, uska saath deti hai.

### Bade tests kaise bane

Scan sahi hai, to use sirf time se pakda ja sakta hai: hamare bade tests me `5 · 10^4` students hain, scan ke liye lagbhag `1.25 · 10^9` checks. `<` wale bug ko merges ke aar-paar bahut se barabar scores chahiye, to ek bada test sirf 3 alag scores use karta hai. Jagah wala bug lagbhag kisi bhi badi list par fail hota hai. Ulti list sabse bade jawab deti hai, `n - 1` se 0 tak, aur "upar, neeche, upar" wali list sabse upar wale merge ke beech ko paar karti badi gintiyan banati hai.

### Edge cases jo hamare tests jaanchte hain

Ek student, baad me ek kam score, baad me ek barabar score, sabse zyada aur sabse kam scores, do barabar sabse kam scores, badhte scores (sab 0), girte scores, sab barabar, `30 40 10 20`, ties ke saath zigzag, baari-baari chhote aur bade scores, seedhiyon me barabar jode, sirf 3 ya kuch alag scores wali lists, aur `5 · 10^4` students ki lists: random, ulti aur "upar, neeche, upar".

### Interview follow-ups

- "Right me **bade** elements gino." Scores negate karo (ya comparison ulto aur tie ka niyam rakho taaki barabar scores ab bhi na ginein) aur wahi code chalao.
- "Iski jagah **left** me chhote elements gino." List ulto, wahi code chalao, aur jawab ulto: tumse pehle ke students tumhare baad ke ban jaate hain, aur "chhota" "chhota" hi rehta hai. `1 3 2` par jaancho: left ke jawab `0 1 1` hain.
- "Right me wo elements gino jo kam se kam `d` se chhote hain." Shart ab merge ka comparison nahi, to merge se pehle ek alag two-pointer pass lagao, jaise pichhli samasya me, par har left student me jodo.
- "List badalti hai: scores ek-ek karke end me judte hain." Merge sort ko poori list chahiye. Scores par Fenwick tree ek baar me ek student sambhaalta hai; wo tum aage ke stage me seekhoge.
- "Har student ki score ke hisaab se rank bhi print karo." Call ke baad `idx` pehle se score ke hisaab se sorted students hain (ties roll ke kram me), to `idx[k]` ki rank `k + 1` hai, muft me.
- "Kitne nahi, asli kam wale students lautao." Sirf output `n^2 / 2` numbers ho sakta hai. Tareeka chunne se pehle seemayein poochho.

**Reflection ek naye idea ko purane se jodta hai: inversion counter har out-of-order jodha pehle hi dhoondh leta tha; merge ki left taraf se ginna, aur scores ki jagah student numbers sort karna, us ek total ko har student ke ek jawab me badal deta hai, ye bhoole bina ki kaun kaun hai.**
