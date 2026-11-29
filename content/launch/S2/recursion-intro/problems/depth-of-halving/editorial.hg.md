## Samasya

**`10^18` tak ke har `n` ke liye recursion se `f(n)` nikaalo, jahan `f(1) = 0`, even `n` ke liye `f(n) = 1 + f(n / 2)` aur odd `n > 1` ke liye `f(n) = 1 + f(n − 1)`. `f(n)` aur sabse gehri jagah par call stack ke frames ki ginti print karo.**

```text
Input    Output
2        4 5
7        0 1
1
```

`7 → 6 → 3 → 2 → 1` me 4 steps hain, aur sabse gehri jagah par stack me 5 frames hain: raaste ke har number ka ek. `1` ke liye koi step nahi, par pehli call phir bhi ek frame hai.

Do cheezein is samasya ko warm-up se zyada banaati hain. Input `10^18` jitna bada ho sakta hai, to hume pakka hona hai ki recursion **uthli** hai, `10^18` frames gehri nahi. Aur hume **frames** ginne hain, steps nahi, jo ek off-by-one jaal hai jo maasoom lagta hai par hai nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jab input `10^18` ho sakta hai, pehla sawaal hamesha "mera code kitne steps lega?" hota hai, kyunki `n` ke aas-paas steps namumkin hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` numbers `n` milte hain, aur **har number ki ek line** print karni hai.
- Har line me **do numbers** hain: `f(n)` aur recursion ki **gehraai**.
- `f(n)` **steps** ginta hai: har `÷ 2` ya `− 1` ek step hai.
- Gehraai **frames** ginti hai: `steps` ki har call jo ek hi samay stack par hai, ek frame hai.
- Niyam me **koi chunaav nahi**: even number ko aadha karna hi hai, odd ko 1 kam karna hi hai.
- `n` **`10^18`** ho sakta hai, jo 32-bit `int` me nahi aata.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int steps(long long n, int level) {
    // base case: n == 1, remember level as the deepest frame
    // even: one step, then n / 2 at level + 1
    // odd:  one step, then n - 1 at level + 1
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek ginti lautata hai, apna frame number saath rakhta hai, aur agle number par khud ko bulata hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**. Tab `f(1) = 0` aur gehraai 1 hai.
- `n` kitna bada ho sakta hai? **`10^18`.** Hume `long long` / `long` chahiye; JavaScript me `Number` sirf `2^53` tak exact hai, lagbhag `9 · 10^15`, to hum `BigInt` lete hain.
- Kitne numbers? **20000 tak.**

### Output ke baare me sawaal

- `f(n)` kitna bada hai? Hum dikhayenge ki `n ≤ 10^18` ke liye ye zyada se zyada **117** hai. To jawabon ke liye `int` kaafi hai.
- Kya gehraai hamesha `f(n) + 1` hai? Hum dekhenge ki **kyun** hai, aur kyun ek laaparwaah counter `f(n)` print karta hai.

### Frames ke baare me sawaal

- Yahan frame kya hai? **`steps` ki ek call jo shuru ho chuki hai aur abhi lauti nahi.** Har ek ka apna `n`, apna `level` aur apna `rest` hai.
- Stack sabse gehra kab hai? **Jab base case chalta hai**, kyunki uske pehle ki har call abhi jawab ka intezaar kar rahi hai.
- Kya loop wale version ke liye frame count print karte hain? **Nahi**: sawaal recursive function ke baare me hai, isiliye function `level` saath rakhta hai.

### Recursion ke baare me sawaal

- Ye kitna gehra jaata hai? Zyada se zyada **118 frames**. Ye bahut chhota hai, jabki `n` bahut bada hai.
- Kul kitni calls? Gehraai jitni hi: har call **ek** call karti hai, to calls ek hi chain banaati hain.

> **Note:** "Kitna gehra?" aur "kitni calls?" ka jawab tabhi ek hota hai jab har call zyada se zyada ek recursive call kare. Ackermann wali samasya me jawab 4000 aur 8 million the; yahan dono zyada se zyada 118 hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 1   ->  f = 0, frames = 1
```

**Kyun ye example?** Ye base case hai. Ye dikhata hai ki gehraai `f(n)` nahi hai: zero steps ko bhi ek frame chahiye, khud call.

```text
n = 8   ->  8 → 4 → 2 → 1   ->  f = 3, frames = 4
```

**Kyun ye example?** Do ki power sirf aadhi hoti hai. Ye neeche aane ka sabse tez raasta dikhata hai: `f(2^k) = k`.

```text
n = 7   ->  7 → 6 → 3 → 2 → 1   ->  f = 4, frames = 5
```

**Kyun ye example?** Ye dono niyam milata hai. Har `− 1` ke baad aadha karna aata hai, kyunki odd number me se 1 ghatane par even milta hai.

```text
n = 10^18   ->  f = 82, frames = 83
```

**Kyun ye example?** Ye sabse bada input hai. Har baar 1 ghatane wale loop ko `10^18` steps chahiye hote; is niyam ko 82.

Haath se chalane ke liye hum pehla sample lenge: `7` dono niyam use karta hai, aur `1` akela base case hai.

Kuch observations:

- **Odd step ke baad hamesha even step aata hai.** `n` odd matlab `n − 1` even, to agla step aadha karta hai.
- To har **do** steps me number kam se kam **aadha** hota hai. Isiliye raasta chhota hai.
- `10^18` ko 1 tak aadha karne me lagbhag 60 baar aadha karna padta hai (kyunki `2^60` lagbhag `1.15 · 10^18` hai). Har aadhe se pehle zyada se zyada ek `− 1` ke saath, `f(n)` zyada se zyada lagbhag `2 · 60 = 120` hai.
- Har call theek ek call karti hai, to frames **ek chain** banaate hain: sabse gehri jagah base case hai, aur uske neeche pehle ka har frame abhi intezaar kar raha hai.

### Brute force

Sabse seedha idea ek loop hai jo niyam follow kare aur gine:

```python
count = 0
while n != 1:
    if n % 2 == 0:
        n //= 2
    else:
        n -= 1
    count += 1
```

Ye sahi aur tez hai, zyada se zyada lagbhag 120 steps. Loop ke liye gehraai ka sawaal bematlab hai (sirf ek frame hai), to brute force frames ke liye `count + 1` print karta hai, jo recursion hume dikhayega.

Ek alag "brute force" idea, jo kaam **nahi** karta, dekhne layak hai kyunki log ise aazmaate hain: har baar 1 ghatao, `f(n) = 1 + f(n − 1)`. `n = 10^18` ke liye ye `10^18` calls hain. Ye kabhi khatam nahi hota, aur recursion ki tarah usse bahut pehle stack overflow ho jaata. **Aadha karne wala niyam hi samasya ko mumkin banata hai.**

### Optimal

Chalo **leap of faith** lete hain. Maan lo agle number par call pehle se wahan se sahi steps lautati hai. To `n` se ek step aur.

- **Base case:** `n == 1`. Zero steps. Ye frame sabse gehra hai, to hum iska `level` likh lete hain.
- **Even `n`:** `rest = steps(n / 2, level + 1)`, `1 + rest` lautao.
- **Odd `n`:** `rest = steps(n − 1, level + 1)`, `1 + rest` lautao.

```python
deepest = 0

def steps(n, level):
    global deepest
    if n == 1:
        deepest = level
        return 0
    if n % 2 == 0:
        rest = steps(n // 2, level + 1)
    else:
        rest = steps(n - 1, level + 1)
    return 1 + rest
```

`main`, `steps(n, 1)` bulata hai: pehli call frame 1 hai.

Chalo `7` par haath se chalate hain aur frame numbers ke saath call stack banate hain:

```text
frame 1: steps(7)  odd, calls steps(6)
  frame 2: steps(6)  even, calls steps(3)
    frame 3: steps(3)  odd, calls steps(2)
      frame 4: steps(2)  even, calls steps(1)
        frame 5: steps(1)  base case, deepest = 5, returns 0
      frame 4: returns 1 + 0 = 1
    frame 3: returns 1 + 1 = 2
  frame 2: returns 1 + 2 = 3
frame 1: returns 1 + 3 = 4
```

Jis pal `steps(1)` chalta hai, paancho frames stack par hain: `7`, `6`, `3`, `2` aur `1`. **Raaste ke har number ka ek frame hai, aur raaste me steps se ek number zyada hai.** Isiliye gehraai `f(n) + 1` hai.

> **Note:** Steps arrows `→` hain; frames numbers hain. Chaar arrows paanch numbers ko jodte hain. Ye wahi off-by-one hai jo baad ke khambhon aur unke beech ke hisson me hota hai: wahi gino jo poochha gaya hai.

#### `level` kaise safar karta hai?

`level` ek **parameter** hai, to har frame ki apni copy hai, bilkul `n` ki tarah. Frame 1 ko `level = 1` milta hai. Jab wo agle number ko bulata hai, `level + 1` bhejta hai, to naye frame ko 2 milta hai, aur aise hi. Set hone ke baad koi `level` nahi badalta: jab frame 3 ki call wapas aati hai tab bhi uska `level = 3` hai.

Iska matlab frame number **neeche jaate waqt** pata hota hai, jabki steps sirf **upar aate waqt** pata hote hain. Steps ki ginti base case me 0 se shuru hoti hai aur stack khulte waqt har frame me 1 badhti hai. Frame number pehli call me 1 se shuru hota hai aur stack badhte waqt har naye frame me 1 badhta hai. Ye ulti dishaon me chalte hain, aur base case par milte hain: uska `level` gehraai hai, aur uski return value 0 ginti shuru karti hai.

Kya hum `level` chhod kar bhi gehraai print kar sakte hain? Haan: kyunki calls ek chain hain, gehraai hamesha `f(n) + 1` hai. Par jo function do calls karta hai, jaise Ackermann, usme gehraai steps plus ek **nahi** hoti, aur `level` parameter use naapne ka aasan tareeka hai. Yahan ise saath rakhna seekhne se baad me aasaani hogi.

#### Recap

1. Har do steps me `n` kam se kam aadha hota hai, to recursion uthli hai.
2. Raaste ke har number ka ek frame hai, to gehraai `f(n) + 1` hai.
3. Base case sabse gehra frame hai, to wahi `level` likhta hai.
4. `n` ko 64 bits chahiye, par jawab `int` me aa jaate hain.

#### Ye zyada se zyada 117 kyun hai?

Chalo numbers ko **binary** me dekhte hain, kyunki wahan aadha karna aur 1 ghatana aasan hai:

- Even number ko aadha karna uska aakhri binary digit hata deta hai, jo `0` hai. Jaise `110 → 11` (6 se 3).
- Odd number me se 1 ghatana uska aakhri digit `1` se `0` kar deta hai. Jaise `111 → 110` (7 se 6).

To aage wale ko chhod kar har `1` digit ek `− 1` step leta hai, aur aage wale ko chhod kar har digit ek aadha-karne wala step. Agar `n` me `b` binary digits hain aur unme se `c` `1` hain:

**`f(n) = (b − 1) + (c − 1)`.**

Jaanch: `7 = 111` me `b = 3`, `c = 3`, to `f = 2 + 2 = 4` ✓. `8 = 1000` me `b = 4`, `c = 1`, to `f = 3 + 0 = 3` ✓.

`n ≤ 10^18` ke liye `n` me zyada se zyada 60 binary digits hain. Sabse bada `f` us 60-digit number se aata hai jisme `10^18` se neeche rehte hue sabse zyada `1` hon. Wo number `864691128455135231` hai, jo binary me `1011111...1` hai (ek `1`, ek `0`, phir 58 `1`): 60 digits aur 59 ones, to `f = 59 + 58 = 117` aur gehraai 118. Hamara recursion isse kabhi gehra nahi, to har language me surakshit hai.

> **Note:** Code me is formula ki zaroorat nahi. Ye ek jaanch hai, aur **saboot hai ki gehraai chhoti hai**. Bade input wali kisi bhi recursion samasya ko hal karne me gehraai chhoti saabit karna bhi shaamil hai.

#### Galat raaste jo dekhne chahiye

**1. Hamesha aadha karo.** "Aadha karna tez hissa hai, to bas aadha karo":

```python
def steps(n, level):
    if n == 1:
        return 0
    return 1 + steps(n // 2, level + 1)
```

`7 // 2 = 3`, to ye `7 → 3 → 1` chalta hai aur 4 ki jagah 2 bolta hai. Integer division ne chupchaap `− 1` step kar diya bina gine. **Seekh: niyam jaisa likha hai waise follow karo; jo shortcut ek case chhod de wo jawab badalta hai, sirf speed nahi.**

**2. Frames 0 se.** Pehli call ko `level = 0` dene se frames `0, 1, 2, ...` number hote hain, aur tab sabse gehre frame ka number `f(n)` hota hai, frames ki ginti nahi. `7` ke liye ye `4 5` ki jagah `4 4` print karta hai, aur `1` ke liye `0 0`, jaise call `steps(1)` stack par thi hi nahi. **Seekh: jab "level" se gino, tay karo ki wo frames ginta hai (1 se shuru) ya tumhare neeche ki calls (0 se shuru).**

**3. 32-bit `n`.** `n` ko `int` me padhna `2147483647` se upar ki har cheez par fail hota hai. Java me `Integer.parseInt("1000000000000000000")` exception phenkta hai aur program crash hota hai. C++ me padhna fail hota hai aur value galat hoti hai. **Seekh: kuch aur likhne se pehle type ko sabse bade input, yahan `10^18`, se jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `n == 1` hai, jo 0 lautata hai aur level likhta hai? Haan.
- Kya even numbers `n / 2` par aur odd `n − 1` par jaate hain? Haan, kabhi ulta nahi.
- Kya pehli call `level = 1` use karti hai? Haan, to gehraai frames ki ginti hai.
- Kya har `n` ke liye `deepest` reset hota hai? Haan, `main` me, har call se pehle.
- Kya `n` 64-bit number hai (JavaScript me `BigInt`)? Haan.
- Kya gehraai surakshit hai? Zyada se zyada 118 frames.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: dikhana ki gehraai chhoti hai, aur frames sahi ginna.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: calls apne frame numbers ke saath 7 ke raaste par neeche jaati hain, base case sabse gehra frame likhta hai, aur ginti wapas upar aati hai.

[[visual:halving-dry-run]]

### Time complexity kya hai?

`f(n) + 1` calls, har ek `O(1)`. Kyunki `f(n) ≤ 2 · log₂ n`, Time complexity har number ke liye `O(log n)` hai, aur kul `O(t · log n)`: 20000 numbers ke liye zyada se zyada lagbhag 2.4 million calls.

### Space complexity kya hai?

Sabse gehri jagah par stack me `f(n) + 1` frames hain: `O(log n)`, yahan zyada se zyada 118.

### Dilchasp observations

- Bahut bade number par recursion bhi uthli ho sakti hai, jab tak number **tezi se chhota** ho. Aadha karna gehraai ko lagbhag `log n` banata hai; 1 ghatana use `n` bana deta.
- Chain recursion me (har call ek call kare), **gehraai = calls ki ginti = steps + 1**.
- Binary nazariya niyam ko digits ginne me badal deta hai: `f(n) = (b − 1) + (c − 1)`. Do ki powers sabse tez hain (`c = 1`); `2^k − 1` jaise numbers apne size ke liye sabse dheeme.
- Base case sabse gehra frame hai, to gehraai likhne ki sahi jagah wahi hai.

- Is chapter ki Collatz samasya se milao: wahan value **badh** sakti hai (`3n + 1`) aur raasta 524 steps lamba ho sakta hai; yahan value kabhi nahi badhti aur lakh crore guna bade numbers ke liye bhi raasta zyada se zyada 117 steps ka hai.
- Dono outputs chain ki ek baat se jude hain, par alag tareeke se nikalte hain: ek return values se, ek parameter se. Ye har us recursion ke liye achhi aadat hai jahan "jawab kya hai?" ke saath "main kahan hoon?" bhi jaanna ho.

### Aam galtiyan

- Odd numbers ko bhi aadha karna (integer division chhoota step chhupa deta hai).
- Level 0 se shuru karna aur gehraai ki jagah `f(n)` print karna.
- `n` ko `int` me padhna.
- Har `n` se pehle `deepest` reset karna bhool jaana. Yahan kismat se phir bhi sahi rahta, kyunki base case hamesha use badal deta hai, par doosri samasyaon me purana global galat jawab deta hai.
- JavaScript me `10^18` ke liye `Number` lena: wahan `10^18 − 1` exact nahi.

### Edge cases jo hamare tests jaanchte hain

`n = 1` (0 steps, 1 frame), `n = 2` aur `n = 3`, `2^59` tak do ki powers, bahut saare `1` bits wale numbers, sabse gehra case `864691128455135231` (117 steps, 118 frames), sabse bada input `10^18`, `2^31` se thoda upar ki values, aur ek saath 20000 numbers.

### Interview follow-ups

- "Bina recursion ya steps par loop ke `f(n)` nikaalo." Binary digits aur `1` gino: `f(n) = (b − 1) + (c − 1)`.
- "Agar odd number `n + 1` par bhi ja sake, aur tumhe sabse kam steps chahiye?" Ab chunaav hai. Odd `n` ke liye `n − 1` aur `n + 1` me se jo 4 se divide ho, us par jaana sabse achha hai (`n = 3` ko chhod kar). Ise saabit karna ek achhi greedy practice hai.
- "`n = 10^18` ke liye `f(n) = 1 + f(n − 1)` kitna gehra jaata, aur kya hota?" `10^18` frames: lagbhag turant stack overflow.

**Reflection naye idea ko purane se jodta hai: lesson ne kaha tha ki input ke size se zyada gehraai maayne rakhti hai, aur yahan `10^18` ke input ko sirf 118 frames chahiye kyunki har do steps use kam se kam aadha kar dete hain.**
