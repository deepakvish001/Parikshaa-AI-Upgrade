## Samasya

**Tumhe text ki ek poori line aur ek character `c` milta hai. Print karo ki text me `c` kitni baar aata hai, case-sensitive. Function `countChar(text, c)` likho.**

```text
Input                         Output
Aman and Ravi ate a mango     6
a
```

Small `a` chhe words me se har ek me ek baar aata hai. Shuruaat ka capital `A` alag character hai, isliye wo nahi ginta.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Text input me pehla sawaal hai: "Ye ek word hai ya poori line?" Ye tay karta hai ki input kaise padhna hai, kisi bhi logic se pehle.

Chalo statement ko uske **key hisson** me todte hain:

- Text ek **poori line** hai. Isme **spaces** ho sakte hain, aur har word ginta hai.
- `c` agli line par **ek character** hai.
- Hum **ek number** print karte hain: ginti.
- Ginti **case-sensitive** hai: `a` aur `A` alag characters hain (codes 97 aur 65).
- Agar `c` kabhi nahi aata, to jawab **0** hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int countChar(const string& text, char c) {
    int count = 0;
    // look at every index of text
    return count;
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai (text aur ek character), bahar kya aata hai (0 se length tak ka ek number), aur `count` 0 se shuru hota hai.

### Text ke baare me sawaal

- Kya isme spaces ho sakte hain? **Haan**, words ke beech. Isiliye poori line padhni hai.
- Ye kitna lamba ho sakta hai? **2·10^5 characters tak.** Iske upar ek pass tez hai.
- Kaunse characters aa sakte hain? **Koi bhi printable character**: letters, digits, `.` aur `+` jaise symbols, aur spaces.
- Kya `c` space ho sakta hai? **Nahi.**

> **Note:** C++ me `cin >> text` sirf pehle space tak padhta hai. Poori line ke liye `getline(cin, text)` chahiye. Java me `readLine()` poori line deta hai. Python me line ko jaisi hai waisi padho.

### Output ke baare me sawaal

- Ek number. `0` ek normal jawab hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Aman and Ravi ate a mango, c = a   ->  6
```

**Kyun ye example?** Isme spaces hain, to ye jaanchta hai ki hum poori line padhein, aur isme capital `A` hai, to ye case jaanchta hai.

```text
Mr. Rao paid Rs. 500., c = .       ->  3
```

**Kyun ye example?** `c` ek symbol hai, aur ek dot bilkul aakhri index par hai. Dono aisi jagah hain jahan shortcut wali tarkeebein fail hoti hain.

```text
banana bread, c = z                ->  0
```

**Kyun ye example?** `c` aata hi nahi. Jawab `0` hona chahiye, koi error ya khaali line nahi.

Chalo pehle example ko haath se chalate hain, index 0 se shuru karke:

- index 0: `A`. Kya ye `a` hai? Nahi, `65` `97` nahi hai. count 0 rehta hai.
- index 1: `m`. Nahi.
- index 2: `a`. Haan, count = 1.
- index 3: `n`. Nahi. Index 4: ek space. Nahi.
- index 5: `a`. Haan, count = 2.
- ... aur aise hi: match indexes 2, 5, 10, 14, 18 aur 21 par hain, isliye count 6 par khatam hota hai.

Kuch observations:

- Hume **har** index dekhna hai. Koi bhi character `c` ho sakta hai.
- Har index par ek comparison kaafi hai. Ginti ke alawa kuch rakhna nahi padta.
- Spaces bas characters hain. Wo kabhi `c` ke barabar nahi hote, isliye unke liye koi khaas case nahi.

### Brute force

Python me ek seedha idea: har ek-character wali substring kaato aur `c` se compare karo.

```python
count = 0
for i in range(len(text)):
    if text[i:i + 1] == c:
        count += 1
```

Ye sahi hai. Par har kadam ek chhoti nayi string banata hai, jabki ek character compare karna kaafi hai.

### Optimal

Characters ko seedha compare karo, ek counter ke saath:

```python
def count_char(text, c):
    count = 0
    for i in range(len(text)):
        if text[i] == c:
            count += 1
    return count
```

Ek galat raasta jo dekhna chahiye: Java me ek "smart" one-line jawab hai `text.split(String.valueOf(c)).length - 1`, yaani tukdon ki ginti me se ek. Ye do tareeke se toot'ta hai. `split` apne argument ko regular expression ki tarah padhta hai, isliye `"."` ka matlab "koi bhi character" hai aur `"+"` to exception hi de deta hai. Aur `split` end ke khaali tukde chhod deta hai, isliye aakhri index wala `c` nahi ginta. **Seekh: saada loop theek wahi kehta hai jo tumhara matlab hai. Library shortcuts tabhi lo jab unke niyam pata hon.** Ek aur fisalan hai "safe rehne ke liye" sab kuch lowercase kar dena, jo capital `A` ko bhi gin leta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum **poori line** padhte hain, ek word nahi? Haan: C++ me `getline`, Java me `readLine`.
- Kya `count` 0 se shuru hota hai aur har match par 1 badhta hai? Haan.
- Kya characters bilkul compare karte hain, bina case badle? Haan.
- Kya loop index 0 se aakhri index tak jaata hai? Haan: `i < n`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har baar jab loop ko `c` milta hai, ginti badhti hai.

[[visual:count-char-dry-run]]

### Time complexity kya hai?

`n` characters me se har ek ke liye ek comparison, to Time complexity `O(n)` hai. Line padhna bhi `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: ek counter aur ek index.

### Dilchasp observations

- Ye wahi "match gino" wala loop hai jo humne arrays ke liye likha tha. String characters ki ek line hai.
- Is samasya ka mushkil hissa **input** hai, loop nahi. Poori line padhna apne aap me ek skill hai.
- C++ me `count(text.begin(), text.end(), c)` hai aur Python me `text.count(c)`. Ye wahi walk karte hain; loop jaanne se unki keemat pata chalti hai.

### Aam galtiyan

- C++ me `cin >> text`, jo sirf pehla word padhta hai.
- Text ya `c` ko lowercase karna.
- Ginti ke liye `split` lena, jo symbols par aur end wale `c` par fail hota hai.
- Loop index 1 se shuru karna ya aakhri index se pehle rok dena.

### Edge cases jo hamare tests jaanchte hain

Ek character ka text, 2·10^5 characters ka sabse lamba text jawab 0 ke saath aur har character `c` ke saath, pehle aur aakhri index par `c`, `+` ya `*` jaisa regex symbol `c`, digit `c`, words ke beech kai spaces, aur ek letter ke dono case.

### Interview follow-ups

- "Case ki parwah kiye bina gino." Pehle text aur `c` dono ko lowercase karo; ab yahi samasya maangti hai.
- "Har letter ek saath gino." 26 boxes ka count array lo, frequency arrays chapter wala hi idea.

**Reflection naye idea ko purane se jodta hai: character ginna arrays ka counting loop hi hai, aur nayi skill poori line padhna hai taaki koi word chhoot na jaaye.**
