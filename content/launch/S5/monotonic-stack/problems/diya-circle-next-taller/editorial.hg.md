## Samasya

**`n` diye ek circle me khade hain. Har diye ke liye clockwise chalo aur pehle strictly lambi lau wale diye tak ke steps gino; agar koi nahi hai to `-1` print karo. Ye kaam indices ke stack se `O(n)` me karo.**

```text
Input           Output
2               2 1 -1 1 2 1
6               -1
6 2 7 2 5 3
1
9
```

`6` se pehli lambi lau `7` hai, do steps door. `7` sabse lamba hai, isliye use `-1` milta hai. `5` se Meera `3` ke paas se guzarti hai aur phir circle ki shuruaat ke paar `6` par pahunchti hai: 2 steps. Ek diye wale circle me kuch lamba nahi hai: `-1`.

## Samasya samjho

Seedhe code par mat koodo. Lesson me humne ek **row** me next greater element dhoondha tha: jawab hamesha right me tha, aur row ke aakhir wale jin elements ka jawab nahi mila unhe `-1` mila. Yahan row ko mod kar **circle** bana diya gaya hai. Aakhri diye ka padosi pehla diya hai. Bas itna sa badlaav seedha one-pass code tod deta hai, aur hume theek se dekhna hai ki kahan.

> **Note:** Interview me kisi bhi "next greater" samasya ka pehla sawaal hai: "row hai ya circle?" Doosra: "strictly greater, ya greater ya equal?" Dono jawab code badalte hain, aur dono aasaani se chhoot jaate hain.

Statement ko uske **key parts** me todte hain:

- Diye ek **circle** banate hain: diya `n` ke baad diya `1` aata hai.
- Meera sirf **clockwise** chalti hai, jo input me "right ki taraf, phir shuruaat par wapas" hai.
- Wo pehli **strictly lambi** lau par rukti hai. **Barabar** lau use nahi rokti.
- Hum **steps ki ginti** print karte hain, height nahi aur diye ka number bhi nahi.
- Agar circle me kuch bhi lamba nahi hai, to jawab **`-1`** hai.
- Ek input me kai circles hain, aur sab sizes milakar zyada se zyada `10^5` hain.

Koi bhi logic likhne se pehle, function ka shape likh lete hain jise hum bharenge:

```cpp
vector<int> stepsToTaller(const vector<long long>& h) {
    // a stack of indices that still wait for a taller flame
    // walk the circle so that every diya can see every other diya once
    // when a diya is answered, write the number of steps into ans[index]
}
```

Abhi har line nahi pata. Par itna pata hai ki function heights leta hai, indices stack par rakhta hai, aur har diye ke liye ek number lautata hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Ek diye ke paas koi doosra diya nahi, to jawab `-1` hai.
- Kya do lau ki height barabar ho sakti hai? **Haan**, aur barabar lau jawab **nahi** hai.
- Lau kitni lambi ho sakti hai? **10^6 tak**, to heights 32-bit `int` me aa jaati hain. Hum unhe jodte nahi.
- Kul kitne diye? Sab circles milakar **`10^5` tak**.

### Chalne ke baare me sawaal

- Kya Meera kabhi apne hi diye ke aage nikalti hai? **Nahi.** Agar koi doosra diya lamba nahi, to wo apne diye par wapas aati hai, jo khud se lamba nahi, aur jawab `-1` hai.
- To sabse bada jawab kya ho sakta hai? **`n - 1`**: lamba diya uske theek pehle wala hai.
- Kya jawab kabhi `0` hota hai? **Nahi.** Wo kam se kam ek step chalti hai.

> **Note:** Sabse bada jawab `n - 1` hai, `n` nahi. Isse pata chalta hai ki kitna chalna hai: har diye ko bas agle `n - 1` diye dekhne hain. Do chakkar ka walk har diye ke liye kaafi se zyada hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Code me hum positions 0 se ginte hain, to kahani ka diya `1` index `0` hai.

```text
h = 1 2 3 4 5        ->   1 1 1 1 -1
```

**Kyun ye example?** Ek chadhti row. Har diye ka jawab uska right padosi hai, aur aakhri, `5`, sabse lamba hai. Wrap ki zaroorat nahi. Lesson ka seedha row algorithm yahan sahi jawab deta hai, isliye sirf ye example samasya ko chhupa deta.

```text
h = 5 4 3 2 1        ->   -1 4 3 2 1
```

**Kyun ye example?** Ek girti row. Row me sabko `-1` milta. Circle me pehle ke baad har diya shuruaat ke paar chalkar `5` dhoondh leta hai. Diya `4` `3`, `2`, `1` ke paas se guzarkar `5` tak pahunchta hai: 4 steps, jo `n - 1` hai, sabse bada mumkin jawab.

```text
h = 5 5 3 5          ->   -1 -1 1 -1
```

**Kyun ye example?** Barabar heights. Teeno `5` sabse lambe hain. Koi bhi doosre se strictly lamba nahi, to teeno ko `-1` milta hai. Sirf `3` ka jawab hai.

Kuch observations:

- Row me stack algorithm aakhir me kuch indices stack par chhod deta hai. Circle me ye theek wahi diye hain jinka lamba diya unse **pehle** hai, shuruaat ke paar.
- Har diye ko zyada se zyada `n - 1` diye aage dekhne hain.
- Barabar lau jawab nahi hai, to pop ki condition **strict** `<` honi chahiye.

### Brute force

Sabse seedha idea kahani ke hisaab se chalta hai: har diye se clockwise ek-ek step chalo aur pehli lambi lau par ruko.

```python
for i in range(n):
    ans[i] = -1
    for d in range(1, n):
        if h[(i + d) % n] > h[i]:
            ans[i] = d
            break
```

`% n` wrap karta hai: index `n` `0` ban jaata hai, index `n + 1` `1` ban jaata hai, aur aise hi aage. Ye sahi hai, aur yahi program hum chhote tests par tez wale ko check karne ke liye use karte hain.

Ye kitna slow hai? Sabse bure case me har diya lagbhag poora circle chalta hai. Girti row `n, n - 1, ..., 1` lo: diya `k` `k` steps chalta hai, to kul lagbhag `n^2 / 2` hai. `n = 10^5` ke liye ye `5 · 10^9` steps hain. Bahut zyada.

### Optimal

Pehle lesson ka row version yaad karo. Hum left se right chalte hain. Ek stack un indices ko rakhta hai jo **abhi bhi** lambi lau ka **intezaar** kar rahe hain. Jab naya index `i` aata hai, to har rukne wala index jiski lau chhoti hai, use jawab mil gaya: use pop karo aur jawab likho. Phir `i` push karo. Stack par heights neeche se upar kabhi badhti nahi, to pops hamesha sabse chhoti rukne wali lau pehle lete hain.

Circle me kya galat hota hai? Ek pass ke baad kuch indices abhi bhi stack par hain. Row me unhe `-1` milta. Circle me unka walk abhi khatam nahi hua: unhe abhi apne se **pehle** wale diye dekhne hain.

To trick ye hai: **circle par do chakkar lagao**. `k` ko `0` se `2n - 1` tak chalao aur diya `i = k % n` dekho. Pehle chakkar (`k < n`) me hum bilkul row algorithm karte hain. Doosre chakkar (`k ≥ n`) me hum sirf rukne wale diyon ko **jawab** dete hain. Doosre chakkar me hum kabhi push nahi karte, kyunki har diya pehle se ek baar stack par hai, aur hum nahi chahte ki wo do baar intezaar kare.

`k` se steps ki ginti aasaan hai. Rukne wala diya `top` `k = top` par push hua tha. Use kisi baad wale `k` par jawab milta hai. Meera `top` se `k` tak chali, to jawab **`k - top`** hai. Ye dono chakkar me ek jaisa kaam karta hai: doosre chakkar me `k` `n` se bada hai, to `k - top` shuruaat ke paar ke steps sahi ginta hai.

```python
for k in range(2 * n):
    i = k % n
    while stack and h[stack[-1]] < h[i]:
        top = stack.pop()
        ans[top] = k - top
    if k < n:
        stack.append(i)
```

**Pehla pop hi pehla lamba diya kyun hai?** Ek rukne wala diya `w` dekho. Stack par uske upar har index ki lau zyada se zyada `h[w]` hai, kyunki heights neeche se upar kabhi badhti nahi. Jab ek lambi lau `x` aati hai, to `while` loop `w` ke upar sab kuch pop karta hai (sab zyada se zyada `h[w]` hain, to `x` se chhote), aur phir `w` ko pop karta hai. Aur `x` se pehle `h[w]` se lambi koi lau nahi aayi, warna wo `w` ko pehle hi pop kar deti. To `w` theek apne baad ki pehli lambi lau par pop hota hai.

**Do chakkar kaafi kyun hain?** Diya `w` `k = w` par push hota hai. `k = w + 1` se `k = w + n - 1` ke beech walk har doosre diye ko ek baar dekhta hai. Kyunki `w + n - 1 ≤ 2n - 1`, ye saare `k` hamare do chakkar ke andar hain. Agar inme se koi lamba hai, to `w` ko wahan jawab milta hai. Agar koi nahi, to koi doosra diya lamba nahi, aur `w` ka `-1` bana rehta hai. Jawab `k - top` hamesha `1` aur `n - 1` ke beech hota hai.

Chalo sample 1 ke pehle circle, `h = 6 2 7 2 5 3`, par haath se chalate hain. Stack indices dikhata hai, colon ke baad heights.

```text
k  i  h[i]  what happens                          stack (index:height)
0  0  6     push 0                                0:6
1  1  2     6 is not < 2; push 1                  0:6 1:2
2  2  7     pop 1, ans[1] = 2-1 = 1               0:6
            pop 0, ans[0] = 2-0 = 2               (empty)
            push 2                                2:7
3  3  2     push 3                                2:7 3:2
4  4  5     pop 3, ans[3] = 4-3 = 1               2:7
            7 is not < 5; push 4                  2:7 4:5
5  5  3     push 5                                2:7 4:5 5:3
--- second lap: answer only, no pushes ---
6  0  6     pop 5, ans[5] = 6-5 = 1               2:7 4:5
            pop 4, ans[4] = 6-4 = 2               2:7
            7 is not < 6                          2:7
7  1  2     nothing                               2:7
8  2  7     7 is not < 7: equal is not taller     2:7
9  3  2     nothing                               2:7
10 4  5     nothing                               2:7
11 5  3     nothing                               2:7
end: index 2 is still waiting, so ans[2] = -1
```

Jawab `2 1 -1 1 2 1` hai, jaisa expected tha. Pehle chakkar ke aakhir ko dekho: stack me `7, 5, 3` the. Row me ye teeno `-1` hote. Doosre chakkar ne `5` aur `3` ke jawab circle ki shuruaat me dhoondh liye, aur sirf sabse lamba diya bacha.

> **Note:** `k = 8` par walk phir se index 2 se milta hai, wahi diya jo abhi ruka hua hai. Strict `<` hi use khud ko pop karne se rokta hai. `<=` ke saath wo khud ko pop karke `k - top = 6` likhta, jo `n` hai, ek namumkin jawab.

#### Ek galat mod: sirf ek chakkar

Zyada log pehle row ka code bina badle likhte hain:

```python
for i in range(n):
    while stack and h[stack[-1]] < h[i]:
        top = stack.pop()
        ans[top] = i - top
    stack.append(i)
```

`6 2 7 2 5 3` par ye `2 1 -1 1 -1 -1` print karta hai. Diye `5` aur `3` stack par chhoot jaate hain, to unka `-1` bana rehta hai, jabki `6` shuruaat ke paar wahin hai. Girti row par ek ko chhodkar har jawab galat hai. **Seekh: circle ek row hai jo chalti rehti hai. Jab row algorithm ruke, to poochho ki rukne wale elements ko kya dikhta agar row aage chalti.**

#### Ek galat mod: `<` ki jagah `<=`

```python
while stack and h[stack[-1]] <= h[i]:
```

Ab barabar lau ek rukne wale diye ko pop kar deti hai. `5 5 3 5` par pehla `5` doosre `5` se pop hota hai aur use `1` milta hai. Par statement kehta hai ki barabar lau nahi ginti, to jawab `-1` hai. **Seekh: comparison likhne se pehle tie ka rule zor se bolo: "same height use nahi rokti". Wahi sentence `<` aur `<=` ke beech faisla karta hai.**

#### Ek galat mod: diye ke number ghatana

Koi do chakkar lagata hai, par `i = k % n` ke saath `ans[top] = i - top` likhta hai. Pehle chakkar me `i` aur `k` barabar hain, to sab theek lagta hai. Doosre chakkar me `i` ghoom kar chhota number ban gaya hai. Index 4 wale `5` ke liye, jise index 0 wala `6` jawab deta hai, ye `0 - 4 = -4` deta hai. **Seekh: doori walk ke saath naapo (`k`), array ki position se nahi (`i`). Ya `(i - top + n) % n` se theek karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya loop `k` ki `2n` values ke liye chalta hai? Haan: do chakkar.
- Kya hum sirf `k < n` par push karte hain? Haan: har diya ek baar rukta hai.
- Kya pop ki condition strict `<` hai? Haan: barabar lau nahi ginti.
- Kya jawab `k - top` hai, walk ke steps? Haan.
- Kya jinhe kuch nahi mila unka `-1` bana rehta hai? Haan: hum pehle `ans` ko `-1` se bharte hain.
- Kya har circle ke liye stack reset hota hai? Haan: C aur Java me function ki shuruaat me `top = -1`.

C, Java aur JavaScript me stack ek seedha `int` array hai jiske saath ek `top` index hai: `st[++top] = i` push karta hai, `st[top--]` pop karta hai. Stack me kabhi `n` se zyada indices nahi hote, to size `n` ka array kaafi hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: pehla chakkar har diye ko push karta hai, doosra chakkar sirf rukne wale diyon ko jawab deta hai.

[[visual:diya-circle-dry-run]]

### Time complexity kya hai?

`for` loop `2n` baar chalta hai. Andar ka `while` loop khatarnak lagta hai, to hum stack moves ginte hain. Har index theek ek baar push hota hai (sirf pehle chakkar me) aur zyada se zyada ek baar pop. To poore run me zyada se zyada `n` pushes aur `n` pops hain. Time complexity har circle ke liye `O(n)` hai, poore input par `O(N)`, jahan `N ≤ 10^5` saare `n` ka jod hai. Ye lagbhag `3 · 10^5` seedhe steps hain, brute force ke `5 · 10^9` ke muqable.

### Space complexity kya hai?

Stack aur answer array dono `n` numbers rakhte hain: `O(n)` extra space.

### Dilchasp observations

- Pehle chakkar ke baad stack me wo diye hain jinke **right** me koi lamba diya nahi. Wo ek non-increasing run hain: neeche sabse lamba diya, phir uske baad ka sabse lamba, aur aise hi.
- Doosra chakkar sirf pop kar sakta hai. To wo stack ko kabhi bada nahi kar sakta, aur aakhir me sirf sabse lambe diye bachte hain, sab ek hi height ke.
- Jin diyon ka jawab `-1` hai wo theek **maximum** height wale diye hain. Agar maximum teen baar aata hai, to teen diyon ko `-1` milta hai.
- Kisi diye ka jawab kabhi `0` nahi hota aur kabhi `n - 1` se zyada nahi.

### Aam galtiyan

- Row algorithm ko ek chakkar ke saath use karna: shuruaat ke paar ke jawab kho jaate hain.
- `<=` se pop karna: barabar lau ko lamba gina jaata hai.
- `i = k % n` ke saath `i - top` likhna: doosre chakkar me negative jawab.
- Doosre chakkar me bhi push karna: ek diya do baar rukta hai, aur use `n - 1` se badi doori ka jawab mil sakta hai.
- C ya Java me circles ke beech stack saaf karna bhoolna: purane indices naye circle ko jawab dete hain.

### Hamare tests kin edge cases ko check karte hain

Ek diya, dono order me do diye, sab lau barabar, ek girti row jahan lagbhag har jawab wrap hota hai, ek ghumayi hui chadhti row, ek hi height ke kai sabse lambe diye, sabse bada jawab `n - 1`, ek input me `10^4` chhote circles, aur `10^5` diyon ka ek circle.

### Ek aur tareeka: circle ki copy

Circle sambhalne ka ek aur aam tareeka hai heights ko do baar likhna, `h + h`, aur `2n` values par seedha row algorithm chalana. Diya `i` ka jawab tab doubled row me position `i` ka jawab hai. Ye wahi result deta hai, par isme `2n` heights ka doosra array chahiye. Hamara `k % n` wala loop bina copy ke wahi idea hai: `k` doubled row par chalta hai, aur `k % n` use original se padhta hai.

### Khud test karo: stress test

Tez code par bharosa karne ke liye use bahut saare chhote random circles par brute force se milao. Heights sirf `1` se `3` tak banao, taaki barabar lau aam ho, aur sizes `1` se `8` tak. Dono programs ko kuch hazaar circles par chalao aur pehle fark par ruko. Upar ke saare galat mod pehle kuch sau circles me hi fail ho jaate hain. Chhote tests bugs pakadte hain; bade tests sirf slowness.

### Heights nahi, indices kyun?

Kya stack heights rakh sakta hai? Wo bata sakta hai ki diye ko jawab **kab** mila, par **kis** diye ko, ye nahi. Agar height `2` ki do lau ruki hain, to akeli height nahi bata sakti ki jawab kahan likhna hai, aur steps ki ginti bhi nahi de sakti. Index dono deta hai: height `h[top]` hai, jawab ki jagah `ans[top]` hai, aur steps `k - top` hain. Ye phir se lesson ka rule hai: **indices rakho, values unke through padho.**

### Interview follow-ups

- "Steps nahi, lambi lau ki height print karo." `k - top` ki jagah `h[i]` likho.
- "Counter-clockwise chalo." `k` ko `2n - 1` se `0` tak neeche chalao, ya pehle array ulta karo.
- "Pehli strictly **chhoti** lau." Comparison ulta karke `>` karo: stack non-decreasing ban jaata hai.
- "Kitne diyon ka jawab `-1` hai?" Aakhir me stack par bache indices gino: wo maximum height wale diye hain.

**Reflection ek naye idea ko purane se jodta hai: lesson ka stack ek row par ek pass me "right me next greater" ka jawab deta tha; circle wahi row hai jo do baar dekhi jaati hai, to ek doosra chakkar jo sirf pop karta hai, har rukne wale element ko uska baaki walk de deta hai.**
