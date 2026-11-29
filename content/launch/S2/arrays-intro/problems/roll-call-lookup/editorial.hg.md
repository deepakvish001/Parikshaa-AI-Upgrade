## Samasya

**Ek teacher roll numbers `1` se `n` tak ke attendance marks rakhti hain. Parents ek baar me ek roll number ke baare me poochhte hain. Har sawaal ke liye us roll number ka mark print karo, function `markOf(a, r)` ka use karke.**

```text
Input              Output
6                  25
23 19 25 0 21 24   23
5                  24
3                  0
1                  25
6
4
3
```

Roll `3` ka mark `25` hai, roll `1` ka `23`, roll `6` (aakhri wala) ka `24`, roll `4` ka `0`, aur roll `3` phir se poochha gaya.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek sawaal, "numbers 0 se shuru hote hain ya 1 se?", poora jawab tay kar deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **marks** milte hain, roll number ke kram me: pehla mark roll `1` ka hai, doosra roll `2` ka, aur aise hi aage.
- Phir hume `q` **sawaal** milte hain. Har sawaal **ek roll number** `r` hai.
- Har sawaal ke liye hum **mark** print karte hain, roll number nahi.
- **Zaroori hissa**: roll numbers `1` se shuru hote hain, par array ke boxes `0` se. Bug yahin rehta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
int markOf(const vector<int>& a, int r) {
    // return the mark of roll number r
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array aur ek roll number) aur bahar kya aata hai (ek mark).

### Marks ke baare me sawaal

- Kya mark zero ho sakta hai? **Haan**. Jo student kabhi nahi aaya uska mark `0` hai.
- Mark kitna bada ho sakta hai? **Zyada se zyada 200.** `int` kaafi se bhi zyada hai.
- Kya do students ka mark barabar ho sakta hai? **Haan**. Yahan iska fark nahi padta: hum roll number se dhoondhte hain, mark se nahi.

### Roll numbers ke baare me sawaal

- Kya har poochha gaya roll number `1` aur `n` ke beech hai? **Haan**. Hume kabhi "not found" print nahi karna.
- Kya ek hi roll number do baar aa sakta hai? **Haan**, aur hum har baar jawab dete hain.
- Kya roll `n`, aakhri student, poochha ja sakta hai? **Haan**. Isse dhyaan me rakho.

> **Note:** "Kya aakhri wala poochha ja sakta hai?" chhota sawaal hai jo bada bug pakadta hai. Zyaadatar off-by-one galtiyan sirf pehli ya aakhri jagah par dikhti hain.

### Output ke baare me sawaal

- Har sawaal ke liye ek line, sawaalon ke kram me.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
marks: 23 19 25 0 21 24, question: 3   ->  25
```

**Kyun ye example?** Ye sabse aasan case hai: beech ka ek roll number. Haath se gino to roll `1` `23` hai, roll `2` `19` hai, roll `3` `25` hai.

```text
marks: 23 19 25 0 21 24, question: 6   ->  24
```

**Kyun ye example?** Ye **aakhri** roll number poochhta hai. Jo code ek se gadbad hai, wo yahan ya to galat mark print karega ya crash ho jaayega.

```text
marks: 17, question: 1   ->  17
```

**Kyun ye example?** Ye sabse chhoti class hai: ek student. Roll `1` ek saath pehla bhi hai aur aakhri bhi.

Haath se chalane ke liye hum pehla sample lenge. Isme beech ka roll, pehla roll, aakhri roll, zero mark aur dohraaya hua sawaal, sab hai.

Kuch observations:

- Hume **marks kai baar chahiye**, har sawaal ke liye ek baar, kisi bhi kram me. Isliye unhe **store** karna padega. Ek baar padh kar phenk dena kaafi nahi.
- Roll number **theek batata hai** ki mark kahan hai. Hume kabhi dhoondhna nahi padta.
- Kisi roll number ka jawab kabhi nahi badalta, isliye dohraaya hua sawaal koi alag case nahi.

### Brute force

Sabse seedha idea wahi hai jo insaan kaagaz ke register ke saath karta hai: har sawaal ke liye roll `1` se shuru karo aur list me neeche ginte jao jab tak roll `r` na aa jaaye.

```python
for r in questions:
    roll = 1
    for m in marks:
        if roll == r:
            print(m)
        roll += 1
```

Ye sahi hai. Par har sawaal ke liye ye `n` marks tak chalta hai. Jab `n` aur `q` dono `5·10^4` tak ho sakte hain, to ye `2.5·10^9` kadam tak hai, jo bahut dheema hai.

### Optimal

Array kisi bhi box par seedha kood sakta hai. Agar har mark sahi box me rakhein, to sawaal bas ek nazar hai.

Roll `1` box `0` me jaata hai, roll `2` box `1` me, roll `3` box `2` me. Pattern: **roll `r` box `r - 1` me rehta hai.** To:

```python
def mark_of(a, r):
    return a[r - 1]
```

Chalo pehle sample par haath se chalate hain, index 0 se shuru karke. Array `a = [23, 19, 25, 0, 21, 24]` hai, boxes `0` se `5` tak.

- Sawaal `3`: box `3 - 1 = 2`, `a[2] = 25`. `25` print karo.
- Sawaal `1`: box `1 - 1 = 0`, `a[0] = 23`. `23` print karo.
- Sawaal `6`: box `6 - 1 = 5`, `a[5] = 24`. `24` print karo. Box `5` aakhri box hai, to hum surakshit hain.
- Sawaal `4`: box `3`, `a[3] = 0`. `0` print karo.
- Sawaal `3`: phir box `2`, phir `25`.

Ek galat raasta jo dekhna chahiye: kai log pehle `a[r]` likhte hain. Sawaal `3` par ye `25` ki jagah `a[3] = 0` padhta hai: agle student ka mark. Sawaal `6` par ye `a[6]` padhta hai, jo box hai hi nahi. Java me ye `ArrayIndexOutOfBoundsException` deta hai, aur program ruk jaata hai. C++ me koi jaanch nahi: wahan jo memory hai wo padh kar kachra print karta hai. **Seekh: jab kahani 1 se ginti hai aur array 0 se, to `- 1` ek hi jagah likho aur aakhri position test karo.**

> **Note:** Array ko "surakshit rehne ke liye" ek box bada banane se `a[r]` theek nahi hota. Crash chala jaata hai, par har jawab phir bhi agle student ka mark hai, aur roll `n` khaali extra box padhta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum saare `n` marks sawaalon se **pehle** padhte hain? Haan, boxes `0` se `n - 1` me.
- Kya `markOf` `r - 1` use karta hai? Haan, aur `r = n` par wo box `n - 1` hai, jo maujood hai.
- Kya har sawaal ke liye ek line print hoti hai? Haan, `q` lines.
- Kya output tez hai? Hum lines jama karke ek baar print karte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har sawaal par pointer box `r - 1` par koodta hai aur mark print hota hai.

[[visual:roll-call-dry-run]]

### Time complexity kya hai?

Marks padhna `O(n)` hai. Har sawaal ek array nazar hai, `O(1)`. To kul time complexity `O(n + q)` hai, jabki brute force me `O(n·q)` tha.

### Space complexity kya hai?

Marks ke array ke liye `O(n)`. Ye zaroori hai, kyunki har sawaal kisi bhi student ke baare me ho sakta hai.

### Dilchasp observations

- Data ek baar store karne se dhoondhna ek **seedhi chhalaang** ban gaya. Array ki asli taakat yahi hai.
- `- 1` ginti ke do tareekon ke beech anuvaad hai: log `1` se ginte hain, arrays `0` se.
- Bug `a[r]` lagbhag har sawaal par galat hai, par **crash** sirf aakhri roll par hota hai. Jo test kabhi roll `n` nahi poochhta, usme ye bug crash ki jagah ek chhota galat jawab lag sakta hai.

### Aam galtiyan

- `a[r - 1]` ki jagah `a[r]` padhna.
- Marks padhte-padhte hi sawaalon ka jawab dena, saare marks store hone se pehle.
- Sawaalon ko marks wale array me hi padh lena.
- Mark ki jagah roll number print kar dena.

### Edge cases jo hamare tests jaanchte hain

Ek student, do students, roll `n` kai baar poochha gaya, roll `n` kabhi nahi poochha gaya, har roll aakhri se pehle tak, saare marks barabar, kai zero marks, aur `5·10^4` students aur `5·10^4` sawaalon wale lambe inputs.

### Interview follow-ups

- "Agar roll numbers `101` se shuru hote to?" Tab roll `r` box `r - 101` me rehta. Idea wahi hai: pehla number ghatao.
- "Agar `1..n` ke bahar ka roll number bhi poochha ja sake to?" Dekhne se pehle `1 <= r && r <= n` jaancho, warna ek message print karo.

**Reflection naye idea ko purane se jodta hai: array index bas ek position number hai, aur kahani ke number se index tak jaana ek ghatana hai.**
