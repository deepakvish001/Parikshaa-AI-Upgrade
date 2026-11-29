## Samasya

**Ek library pehle 7 late days me har din ke 2 rupees, days 8 se 30 tak har din ke 5 rupees, aur uske baad har din ke 10 rupees leti hai, par kabhi bhi book ke price se zyada nahi. `q` returns me se har ek ka fine print karo.**

```text
Input          Output
6              0 10 14 19 129 150
0 50
5 200
7 200
8 200
30 500
45 150
```

Time par aayi book 0 deti hai. 8 din late book pehle hafte ke 7 × 2 aur day 8 ke 5 deti hai, yaani 19. 45 din late book slabs se 279 deti, par uska price sirf 150 hai, isliye fine 150 hai.

## Samasya samjho

Turant code par mat koodo. Ye ek story problem hai, isliye lesson wali aadat lagao: **input**, **output** aur **rules** nikaalo, aur baaki sab ko sajawat samjho.

> **Note:** Interview me code se pehle rules apne shabdon me dohrao. "Ek hafte tak 2 roz, day 30 tak 5 roz, uske baad 10 roz, aur book se zyada kabhi nahi" ek hi line hai, aur agar koi rule galat samjha to interviewer tumhe abhi rok sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- **Input:** `q` returns, har line me ek, har ek me late days `d` aur book ka price `p`.
- **Output:** ek line me `q` fines, returns ke kram me.
- **Rule 1:** late days **1 se 7** har din **2**.
- **Rule 2:** late days **8 se 30** har din **5**.
- **Rule 3:** **day 30 ke baad** har late day **10**.
- **Rule 4:** fine **kabhi `p` se zyada nahi**. Ye wo rule hai jo log bhool jaate hain, kyunki ye aakhir me aata hai.

Zaroori shabd hain "har din ka charge uske apne slab ke rate se". 10 din late book "5 rupees wali book" nahi hai. Uske pehle 7 din ab bhi har din 2 ke hain. Meera, Nashik aur desk sajawat hain.

Koi logic likhne se pehle, chalo code ka dhaancha likhte hain:

```cpp
long long fineOf(long long d, long long p) {
    // the fine of one return
}

vector<long long> lateFines(const vector<long long>& days, const vector<long long>& price) {
    // box i of the answer = fineOf(days[i], price[i])
}
```

Andar ka code abhi nahi pata, par ye pata hai ki andar kya jaata hai (ek return) aur bahar kya aata hai (ek number).

### Returns ke baare me sawaal

- Kya `d` 0 ho sakta hai? **Haan**. Book time par aayi, aur fine 0 hai.
- Kya `d` theek 7 ya theek 30 ho sakta hai? **Haan**. Ye border days hain, aur yahi khatarnak values hain.
- Slab total kitna bada ho sakta hai? **Lagbhag 10^7**, 10^6 late days ke liye. Ye `int` me aa jaata hai, par hum surakshit aadat ke liye `long long` / `long` lete hain.
- Kya price slab total se chhota ho sakta hai? **Haan**, lambi deri me aksar. Tab price diya jaata hai.

### Output ke baare me sawaal

- Har return ka ek fine, ek line par, single spaces, input ke kram me.
- Fine 0 ho sakta hai, aur wo 0 hi print hota hai.

## Hal tak pahuncho

Lesson ki sabse achhi aadat: **pehle ek chhota example haath se hal karo.**

```text
5 200    ->  10
```

**Kyun ye example?** Ye sabse aasan case hai: saare late days pehle slab me hain, aur cap ka koi kaam nahi. Sirf rule 1 lagta hai.

```text
10 200   ->  29
```

**Kyun ye example?** Ye pehla border paar karta hai. Days 1 se 7 har din 2 dete hain (14), days 8, 9 aur 10 har din 5 dete hain (15). To 14 + 15 = 29. Agar yahan 50 aaya, to tumne har din ko top rate se lagaya.

```text
45 150   ->  150
```

**Kyun ye example?** Isme har slab aur cap dono lagte hain. Days 1 se 7 se 14, days 8 se 30 ke 23 din se 115, days 31 se 45 ke 15 din se 150 aata hai. Total 279 price 150 se zyada hai, isliye reader 150 deta hai.

Haath se chalane ke liye hum teesra example lenge, kyunki ye har rule ko chhoota hai.

Kuch observations:

- Jab book day 7 ke paar ho, to pehle 7 din ka total hamesha 14 hota hai.
- Jab book day 30 ke paar ho, to pehle 30 din ka total hamesha 14 + 23 × 5 = 129 hota hai.
- To sirf **aakhri** slab ke din ginne padte hain. Usse pehle ke slabs fixed numbers hain.
- Cap slabs ke baad aata hai: pehle total nikaalo, phir use price se milao.

### Brute force

Sabse seedha idea story ko din-dar-din follow karta hai: 1 se `d` tak har late day ke liye uska slab dekho aur 2, 5 ya 10 jodo. Aakhir me agar total `p` se zyada hai, to `p` lo.

```python
total = 0
for day in range(1, d + 1):
    if day <= 7:
        total += 2
    elif day <= 30:
        total += 5
    else:
        total += 10
fine = min(total, p)
```

Ye sahi hai, aur chhote examples par apna formula jaanchne ka badhiya tareeka hai. Par `d` 10^6 tak ho sakta hai, aur returns 2·10^4 tak. Yaani 2·10^10 steps tak, bahut dheema. Constraints bata rahe hain ki hume formula chahiye.

### Optimal

Observations se formula nikalta hai. Aakhri late day ke slab ke hisaab se teen cases hain:

- `d ≤ 7`: har din 2 ka, to total `2 × d` hai.
- `d ≤ 30`: pehle 7 din se 14, aur baaki `d - 7` din se har din 5: `14 + 5 × (d - 7)`.
- `d > 30`: pehle 30 din se 129, aur baaki `d - 30` din se har din 10: `129 + 10 × (d - 30)`.

Phir cap: **fine total aur price me jo chhota ho, wahi hai.**

Chalo `45 150` par upar se shuru karke haath se chalate hain:

- Kya `45 ≤ 7`? Nahi. Kya `45 ≤ 30`? Nahi. To teesra case.
- `raw = 129 + 10 × (45 - 30) = 129 + 150 = 279`.
- Kya `279 ≤ 150`? Nahi. To `fine = 150`.

Aur border days, jahan bugs chhupte hain: `d = 7` se `2 × 7 = 14` aata hai, aur `d = 8` se `14 + 5 × 1 = 19`. Dono formulas border par milte hain, isliye jawab ek din ke rate jitna hi badhta hai, jaisa hona chahiye.

> **Note:** Har border ko uske dono taraf ke din se jaancho: 7 aur 8, 30 aur 31. Jo slab formula beech me sahi aur border par galat ho, wo is tarah ke problem ka sabse aam bug hai.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar karte hain "`d` ka slab dhoondho, phir guna karo". `d = 8` par isse `5 × 8 = 40` aata hai, 19 nahi. Story ne kaha tha ki har din **apne** slab ka rate deta hai. **Seekh: jab kisi point ke baad rate badalta hai, to sirf us point ke baad wale units naya rate dete hain.** Bijli ka bill, income tax aur parking fee sab isi tarah chalte hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya teeno cases 0 se 10^6 tak har `d` ko dhakte hain? Haan: `d ≤ 7`, phir `d ≤ 30`, phir baaki sab.
- Kya `d = 0` se 0 aata hai? Haan, `2 × 0 = 0`.
- Kya cap har case me, slabs ke baad lagta hai? Haan, aakhir me ek line.
- Kya `lateFines` 0 se `q - 1` tak har box bharta hai? Haan, har return ke liye ek call.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko return-dar-return chalte dekhte hain: slab total, price, aur fine.

[[visual:late-fine-dry-run]]

### Time complexity kya hai?

`fineOf` ki har call zyada se zyada do tulna aur ek formula karti hai, to wo `O(1)` hai. `q` returns ke saath Time complexity `O(q)` hai. Input padhna bhi `O(q)` hai.

### Space complexity kya hai?

Days, prices aur fines ke arrays ke liye `O(q)`. Logic khud `O(1)` extra leta hai.

### Dilchasp observations

- Brute force aur formula ek hi jawab dete hain. Apna formula jaanchne ke liye chhote `d` par dono chalao; slab rule aise hi jaanchte hain.
- 14 aur 129 "pehle se diye gaye" hisse hain. Code me inhe `2 * 7` aur `2 * 7 + 5 * 23` likhne se dikhta hai ki ye kahan se aaye.
- Cap ko slabs se koi matlab nahi. Use alag aakhri line rakhne se code rule card jaisa padhta hai.

### Aam galtiyan

- Har late day ko top slab ke rate se lagana.
- Cap bhool jaana, ya slabs jodne se pehle laga dena.
- Doosre slab me `d - 7` ki jagah `d - 8` likhna, jisse ek din chhoot jaata hai.
- Border par `≤` ki jagah `<` lagana. Yahan formulas border par milte hain, par kai slab problems me isse jawab badal jaata hai.

### Edge cases jo hamare tests jaanchte hain

Time par aayi books, har border day (6 se 9 aur 29 se 32), price ke barabar slab total, 1 rupee ki book, 10^6 late days, aur ek test me 20,000 returns.

### Interview follow-ups

- "Agar library chautha slab jod de to?" Har naya slab ek case aur ek fixed "pehle se diya" number jodta hai.
- "Agar rule card har mahine badle to?" Borders aur rates ko do chhote arrays me rakho aur un par loop chalao.

**Reflection naye idea ko purane se jodta hai: lesson ka do slab wala fine teen slabs aur ek cap tak badhta hai, par tareeka wahi hai: haath se hal karo, fixed hisse dhoondho, aur har slab ke liye ek case likho.**
