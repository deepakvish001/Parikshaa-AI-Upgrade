## Samasya

**`n` diye ek circle par rakhe hain. Har diye `s` ke liye, `k` diyon ka wo arc lo jo `s` se shuru hokar clockwise jaata hai, zaroorat ho to ant se ghoom kar, aur usme sabse roshan diye ki roshni print karo.**

```text
Input          Output
5 2            8 8 6 6 3
3 8 1 6 2
```

Arcs `3 8`, `8 1`, `1 6`, `6 2` hain, aur aakhri circle par ghoom kar jaata hai: `2 3`. Unki sabse roshan values 8, 8, 6, 6 aur 3 hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me circle ek ishaara hai poochhne ka: "kya windows ghoom kar jaati hain?" Yahan jaati hain. Har diya ek arc shuru karta hai, to theek `n` arcs hain, seedhi line ki tarah `n - k + 1` nahi.

Chalo statement ko uske **key hisson** me todte hain:

- Diye ek **circle** banaate hain: diye `n` ke baad diya 1 aata hai.
- **Arc** lagaataar `k` diye hain, clockwise, kisi diye `s` se shuru.
- **Har start ke liye ek arc** hai, to `n` jawab.
- Har arc ke liye hum uski **sabse badi** roshni print karte hain.
- Jawab start ke kram me print hote hain: `s = 1, 2, ..., n`.
- `100000` tak diye, roshni `1` se `10000` tak.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
vector<int> arcMax(const vector<int>& b, int k);  // n answers, entry s = arc starting at diya s + 1
```

### Input ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan.** Tab har arc ek diya hai aur jawab khud list hai.
- Kya `k` `n` ho sakta hai? **Haan.** Tab har arc poora circle hai, aur har jawab sabse bada maximum hai.
- Kya do diye barabar roshan ho sakte hain? **Haan.** Fark nahi padta: hum sirf value print karte hain.
- Kya ek arc me ek hi diya do baar aa sakta hai? **Nahi.** `k ≤ n`, to arc kabhi poora ghoom kar wapas nahi aata.

### Output ke baare me sawaal

- Kitne numbers? **`n`**, ek line me.
- Kis kram me? **Arc ke start ke kram me**, diye 1 se diye `n` tak.

### Speed ke baare me sawaal

- Kitne arcs? **`n`, `100000` tak.**
- Ek arc kitna lamba? **`100000` diyon tak.**
- Kya har arc par chal sakte hain? **Nahi.** `n = 100000` aur `k = 50000` ke saath ye `5 · 10^9` steps hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
k = 2, b = 3 8 1 6 2
arcs: [3 8] [8 1] [1 6] [6 2] [2 3]  ->  8 8 6 6 3
```

**Kyun ye example?** Ye pehla sample hai. Chaar arcs list ki saadi windows hain. Sirf aakhri, diye 5 se, ghoom kar diya 1 utha leta hai. Uska jawab, 3, usi ghoome hue diye se aata hai.

```text
k = 3, b = 9 1 1 1
arcs: [9 1 1] [1 1 1] [1 1 9] [1 9 1]  ->  9 1 9 9
```

**Kyun ye example?** Sabse roshan diya **pehla** hai. Seedhi line par diye 3 aur 4 ke arcs kat kar `1 1` aur `1` ho jaate, aur unka jawab 1 hota. Circle par wo ghoom kar 9 dekhte hain. Jo code wrap bhool jaata hai wo `9 1 1 1` print karta hai.

```text
k = 4, b = 5 1 5 2
every arc is the whole circle  ->  5 5 5 5
```

**Kyun ye example?** `k = n` ke saath har arc me saare diye hain. Ye jaanchta hai ki code ab bhi theek `n` arcs banata hai aur apne arrays ke ant se aage nahi chalta.

Kuch observations:

- Agar hum list **do baar** likhen, `3 8 1 6 2 3 8 1 6 2`, to har arc usme `k` items ki ek saadi window hai. Diye `s` ka arc wo window hai jo position `s - 1` (0-based) se shuru hoti hai.
- Hume doubled list ki sirf pehli `n` windows chahiye. Unme aakhri position `n - 1 + k - 1 = n + k - 2` par khatam hoti hai. To hume poori doubled list kabhi nahi chahiye, sirf positions `0` se `n + k - 2`.
- Doubled list banaani bhi nahi padti. Position `i` par diya `i % n` hai. Hum `i` ko **virtual index** kehte hain.
- Virtual indices par ye lesson ka window maximum hai, bina kisi badlaav ke.

### Brute force

Sabse seedha idea: har start ke liye `%` ke saath circle par `k` diye chalo.

```python
out = []
for s in range(n):
    out.append(max(b[(s + j) % n] for j in range(k)))
```

Ye sahi hai, aur chhote tests ke liye hamara brute force hai. Par ye `n` starts me se har ek ke liye `k` steps karta hai: `n · k`, `n = 100000` aur `k = 50000` par lagbhag `5 · 10^9` steps. Bahut dheema.

### Optimal

Hum virtual indices `i = 0, 1, ..., n + k - 2` par window maximum chalaate hain. Deque **virtual** indices rakhta hai jinki roshni front se back tak **girti** hai.

Har `i` ke liye, isi kram me:

1. **Back se pop karo** jab tak `b[back % n] <= b[i % n]` hai. Wo diye phir kabhi sabse roshan nahi ban sakte.
2. **`i` ko back par push karo.**
3. **Front se pop karo** agar front `<= i - k` hai. Wo ab arc me nahi.
4. Agar `i >= k - 1` hai, to window `i - k + 1 .. i` poori hai. Ye wo arc hai jo virtual index `i - k + 1` se shuru hota hai, jo hamesha `< n` hai. Wahan `b[front % n]` rakho.

```python
def arc_max(b, k):
    n = len(b)
    best = [0] * n
    dq = deque()
    for i in range(n + k - 1):
        while dq and b[dq[-1] % n] <= b[i % n]:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            best[i - k + 1] = b[dq[0] % n]
    return best
```

Chalo pehle sample par haath se chalaate hain, index 0 se, `n = 5` aur `k = 2` ke saath:

```text
i  diya  b   pops at back   deque after push  front old?    stored
0  1     3   -              [0]               no            -
1  2     8   0 (3 <= 8)     [1]               no            best[0] = 8
2  3     1   -              [1, 2]            no            best[1] = 8
3  4     6   2 (1 <= 6)     [1, 3]            1 <= 1: pop   best[2] = 6
4  5     2   -              [3, 4]            no            best[3] = 6
5  1     3   4 (2 <= 3)     [3, 5]            3 <= 3: pop   best[4] = 3
```

Jawab `8 8 6 6 3` hain. Aakhri row dekho. Virtual index 5 phir se diya 1 hai, roshni 3. Ye diya 5 (roshni 2) pop karta hai, aur purana front 3 jaata hai kyunki `3 <= 5 - 2`. Window `4 .. 5` diye 5 aur 1 hai: wo arc jo ghoom kar jaata hai.

> **Note:** Deque **virtual** index `i` rakhta hai, `i % n` nahi. Age check `front <= i - k` ek hi doubled line ki do positions compare karta hai. Agar deque `i % n` rakhta, to wrap ke baad 0 jaisa chhota number "bahut purana" lagta, jabki wo abhi juda hai.

### Wrong turns

Pehla wrong turn hai circle bhool kar list ko line maanna. Tab aakhri `k - 1` starts ke paas poori window nahi hoti, aur "jo bacha hai uska max lo" jaisa jaldi ka fix arc ko kaat deta hai. `9 1 1 1` par `k = 3` ke saath ye `9 1 9 9` ki jagah `9 1 1 1` print karta hai. **Seekh: statement me "ghoom kar", "circle", "aakhri ke baad pehla" padho. Phir windows gino: circle par `n` hain.**

Doosra wrong turn hai deque me `i % n` push karna. Ye natural lagta hai, kyunki hum `b[i % n]` compare karte hain. Par tab age check do tarah ke numbers mila deta hai. Doosre sample, `5 1 5 2` par `k = 4` ke saath, diya 0 step 4 par phir `0` ki tarah push hota hai, aur `0 <= 4 - 4` use turant bahar phenk deta hai, jabki wo abhi juda hai. Ab deque khaali hai, aur C++ me uska front padhna undefined behaviour hai. **Seekh: deque ke andar ek seedhi line ki positions rakho, aur `%` sirf value padhte waqt lagao.**

Teesra wrong turn hai har jawab us diye ke neeche rakhna jahan arc **khatam** hota hai: `best[i % n] = ...`. Tab har jawab sahi hai, par galat jagah par, `k - 1` khisak kar. **Seekh: rakhne se pehle shabdon me bolo ki ye window kaun sa arc hai. Yahan: "`i` par khatam hone wali window `i - k + 1` se shuru hone wala arc hai".**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya loop `i` ke liye `0` se `n + k - 2` tak, yaani `n + k - 1` steps chalta hai? Haan, to aakhri window `n - 1` se shuru hone wala arc hai.
- Kya deque virtual indices rakhta hai? Haan.
- Kya har value `% n` ke saath padhi jaati hai? Haan: `b[i % n]`, `b[back % n]`, `b[front % n]`.
- Kya jawab `i - k + 1` par rakha jaata hai? Haan, aur wo index hamesha `0` aur `n - 1` ke beech hai.
- Kya array deque kaafi bada hai? Ye total zyada se zyada `n + k - 1` pushes rakh sakta hai, to `n + k` size ka array surakshit hai.

Languages par kuch notes:

- **C++**: `deque<int>`, aur output ek `string` me bana hua.
- **Java**: `n + k` size ka `int[]` deque, `head` aur `tail` ke saath.
- **Python**: `collections.deque`; output ke liye `" ".join`.
- **C aur JavaScript**: wahi array deque. Virtual index zyada se zyada lagbhag `2 · 10^5` hai, to `int` kaafi hai.

[[code-tabs]]

Circle ki keemat sirf do cheezein hain: ek loop jo `k - 1` steps zyada chalta hai, aur har read par ek `% n`.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: virtual indices circle par ek baar aur thoda aage chalte hain, aur har poori window us arc ko deti hai jo usse `k - 1` steps pehle shuru hota hai.

[[visual:diya-ring-dry-run]]

### Time complexity kya hai?

Loop `n + k - 1` baar chalta hai, zyada se zyada `2n - 1`. Har virtual index ek baar push aur zyada se zyada ek baar pop hota hai. To time complexity **O(n + k)** hai, jo **O(n)** hai kyunki `k ≤ n`.

| version | work per arc | worst test |
|---|---|---|
| walk each arc | `O(k)` | about `5 · 10^9` steps |
| deque over virtual indices | amortized `O(1)` | about `3 · 10^5` pushes and pops |

### Space complexity kya hai?

Deque ek saath zyada se zyada `k` indices rakhta hai, aur jawab me `n` values hain: **O(n)**. Hum doubled list kabhi nahi banaate, to koi extra `n` values copy nahi hoti.

### Dilchasp observations

- "Circle par do baar chalo" wali trick circle par **har** sliding window samasya ke liye kaam karti hai: window sums, window minimums, window me kisi cheez ki ginti. Sirf window wala hissa badalta hai.
- Hume sirf `k - 1` extra steps chahiye, poora doosra chakkar nahi. Poora doosra chakkar bhi sahi hai, par wo `n` extra windows banata hai jinhe hum phenk dete hain.
- Jab `k = n`, har jawab sabse bada maximum hai. Jab `k = 1`, har jawab `b[s]` hai. Dono acche jaldi ke checks hain.
- Do padosi starts ke jawab aksar barabar hote hain: ek bahut roshan diya lagaataar `k` starts ka jawab hota hai. Pehle sample me roshni 8 wala diya 2 diyon 1 aur 2 ke arcs ka jawab hai.
- Deque ka front `>= n` wala virtual index ho sakta hai, doosre chakkar me dekha diya. Ye theek hai: `% n` use sahi diye me badal deta hai.

### Virtual indices ki window hi arc kyun hai

Diye `s` ka arc lo, `s` 1 se `n` tak. Uske diye `s, s + 1, ..., s + k - 1` hain, har ek circle par ghoom kar. 0-based me start `s - 1` hai, aur diye `j = 0 .. k - 1` ke liye `(s - 1 + j) % n` hain. Ab `s - 1` se `s - 1 + k - 1` tak ki virtual window dekho. Virtual index `s - 1 + j` diye `(s - 1 + j) % n` ko darshaata hai. Ye wahi diye hain, usi kram me. To window aur arc ek hi cheez hain. Hume kabhi chahiye sabse bada virtual index `n - 1 + k - 1` hai, jo `n + k - 2` hai, hamare loop ka aakhri step.

Ek window ke andar do virtual indices kabhi ek hi diye ko nahi darshaate. Unka fark `k` se kam hai, aur `k ≤ n`, to `n` se unke remainders alag hain. Isiliye har diya ek arc me zyada se zyada ek baar gina jaata hai, jaisa statement chahta hai.

### Ek aur tareeka: k size ke blocks

Ek doosra linear tareeka hai jise deque bilkul nahi chahiye, aur interviews ke liye jaanna faydemand hai. Doubled line ko `k` ke blocks me kaato. Har position ke liye uske block ke shuru se us tak ka maximum (prefix maximum), aur us se block ke ant tak ka maximum (suffix maximum) rakho. `k` ki har window ek block ka ant aur agle ka shuru cover karti hai, to uska maximum `max(suffix[left], prefix[right])` hai. Ye bhi `O(n)` hai, par isme do extra arrays aur aakhri, chhote block ke saath zyada dhyaan chahiye. Deque version chhota hai aur data sirf ek baar padhta hai, isiliye hum yahan wahi use karte hain.

### Code ko ek baar phir padho

Is code ko lesson ke window maximum se compare karo. Loop ki body wahi chaar steps hai. Teen chhoti cheezein badli: loop ki seema `n + k - 1` hai, har read me `% n` hai, aur jawab `i - k + 1` par jaata hai. Jab koi nayi samasya lesson se alag dikhe, to aksar wo lesson hi hoti hai, bas items ko number karne ka tareeka alag. Pehle wo numbering dhoondho, phir jo jaante ho use dobara use karo.

### Apna code kaise test karo

Submit karne se pehle ye chhote cases haath se try karo:

- `4 3` ke saath `9 1 1 1`: `9 1 9 9` print hona chahiye. Ye chhoota hua wrap pakadta hai.
- `4 4` ke saath `5 1 5 2`: `5 5 5 5` print hona chahiye. Ye deque me `i % n` pakadta hai aur array ke ant se aage chalta hai.
- `5 2` ke saath `3 8 1 6 2`: `8 8 6 6 3` print hona chahiye. Agar `3 8 8 6 6` dikhe, to tumhare jawab arc ke ant ke neeche rakhe hain.
- `1 1` ke saath `7`: `7` print hona chahiye.

### Asli duniya me ye kahan dikhta hai

Schedules me circles har jagah hain. `n` bus stops wali ring road, din ke 24 ghante, hafte ke 7 din, saal ke 12 mahine: "har ghante se shuru hone wale sabse busy 3 ghante, jahan 23:00 ghoom kar 01:00 par jaata hai" bilkul yahi samasya hai. Gol mez, sound card ke circular buffers, aur pipe ke chaaron or lage sensors sab yahi shape dete hain. Fix hamesha wahi hai: do baar chalo, ya `%` se index karo.

### Aam galtiyan

Is samasya ki zyaadatar galtiyan numbering ki hain, deque ki nahi. Deque debug karne se pehle window ki seemaayein aur unke diye print karo, aur unhe haath se likhe arcs se milao.

- Sirf `n - k + 1` windows banana aur ghoom kar jaane wale arcs bhool jaana.
- Deque me `i % n` push karna, jo age check tod deta hai.
- Jawab arc ke start ki jagah ant par rakhna.
- Loop `2n` tak chalana aur `best[n - 1]` se aage jawab likhna.
- Doubled list banakar phir `%` me uski lambai `2n` ko `n` ki tarah use karna.

### Hamare tests ke edge cases

Ek diya, `k = 1`, `k = n`, saare diye barabar, sabse roshan diya pehla (sirf ghoomne wale arcs use dekhte hain), sabse roshan diya aakhri, badhti aur girti roshni, ek lamba arc jahan sirf ek start roshan diya chhodta hai, aur `n` ke paas `k` wale bade tests.

### Interview follow-ups

- "Har arc ka sabse dhundhla diya print karo." Comparison ulat do: jab tak `b[back % n] >= b[i % n]` pop karo.
- "Arcs **anticlockwise** jaate hain." List ulto, hal karo, aur jawab wapas ulto, starts milaane ka dhyaan rakh kar.
- "Wo start dhoondho jiske arc ka sabse roshan diya sabse dhundhla hai." `n` jawabon ka minimum lo, tie par sabse pehla.
- "Photographer lambai bhi chun sakti hai: 1 se `n` tak har `k` ke jawab print karo." Har `k` ke liye deque chalana total `O(n^2)` hai. Chhote `n` ke liye theek; bade ke liye socho ki ek fixed start ka jawab `k` ke saath kaise badhta hai.
- "Har diya jal raha hai ya bujha, aur hume sabse zyada jalte diyon wala arc chahiye." Tab doubled line par ek window **sum** kaafi hai: deque nahi chahiye, sirf ek chalta total.

**Reflection: circle ek line hai jis par do baar chala jaata hai. Deque ke andar us line ki positions rakho, `% n` sirf value padhne ke liye lagao, aur lesson ka window maximum bina kisi aur badlaav ke kaam karta hai.**
