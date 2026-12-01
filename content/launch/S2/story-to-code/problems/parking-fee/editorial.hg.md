## Samasya

**Har car ke paas `HH:MM` me aane aur jaane ka time hai. Fees pehle ghante ki 20 hai (0 minute par bhi), phir har shuru hue aadhe ghante ki 10. Hume `parkingFees(enter, leave)` se har car ki fees lautani hai.**

```text
Input                                 Output
6                                     20 20 20 40 70 20
09:00 10:15 11:50 14:00 18:05 07:30
09:40 11:15 12:20 15:31 21:35 07:30
```

Car 4 `14:00` se `15:31` tak rukti hai, yaani `91` minute: pehla ghanta plus `31` minute, jo `2` aadhe ghante shuru karte hain. To `20 + 2 × 10 = 40`.

## Samasya samjho

Turant code par mat koodo. Is kahani me do chhote jaal hain, ek ghadi me aur ek shabd "shuru" me. Agar hum pehle input, output aur rules nikaal lein, to dono dikh jaayenge.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- **Input:** `n`, phir `n` aane ke times ki ek line, phir `n` jaane ke times ki ek line. Car `i` **dono** lines me box `i` hai.
- **Output:** ek line me `n` fees, usi kram me.
- **Rule 1:** **60 minute tak** ki stay, `0` bhi, `20` ki hai.
- **Rule 2:** uske baad, har **shuru hua** aadha ghanta `10` ka hai. Ye zaroori hai: 1 extra minute bhi aadha ghanta gina jaata hai.
- **Rule 3:** times ghadi ke times hain. Ek ghante me **60** minute hain, 100 nahi.

Station aur Selvi sajaavat hain. Koi bhi logic likhne se pehle, code ka dhaancha likhte hain:

```cpp
int minutesOf(const string& t);   // "HH:MM" -> minutes after midnight
int feeFor(int stay);             // minutes -> rupees

vector<int> parkingFees(const vector<string>& enter, const vector<string>& leave) {
    // for every car: stay = minutesOf(leave[i]) - minutesOf(enter[i]); fee = feeFor(stay)
}
```

`feeFor` abhi nahi pata. Par plan dikh raha hai: text ko number me badlo, number ko fees me badlo.

### Cars ke baare me sawaal

- Kya koi car na ho, aisa ho sakta hai? **Nahi**. Kam se kam 1.
- Kitni? **5 · 10^4 tak.**

### Times ke baare me sawaal

- Kya hamesha do-do digits? **Haan**. `07:05`, kabhi `7:5` nahi.
- Kya stay aadhi raat paar kar sakti hai? **Nahi**. Ek hi din, aur jaana aane se pehle nahi.
- Kya stay `0` ho sakti hai? **Haan**. Fees tab bhi `20` hai.
- Sabse lambi stay? **1439 minute**, `00:00` se `23:59` tak. Sabse badi fees chhoti hai, isliye `int` kaafi hai.

> **Note:** Yahan constraints batate hain ki 32-bit `int` theek hai: sabse badi fees `480` hai. Limits padhna sirf bade numbers dhoondhna nahi hai; ye ye bhi batata hai ki kab unki zaroorat nahi.

### Output ke baare me sawaal

- Ek line, single spaces. Harness wo array print karta hai jo hum lautate hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch stays haath se hal karte hain.

```text
14:00 -> 15:31   stay 91    extra 31  -> 2 half hours -> 20 + 20 = 40
```

**Kyun ye example?** Ye pehle ghante ke baad ki ek normal stay hai, jahan extra minutes poore aadhe ghanton me nahi bante.

```text
10:00 -> 11:01   stay 61    extra 1   -> 1 half hour  -> 20 + 10 = 30
10:00 -> 11:30   stay 90    extra 30  -> 1 half hour  -> 20 + 10 = 30
```

**Kyun ye example?** Ye ek aadhe ghante ke edges hain. Ek minute use shuru karta hai; tees minute use theek bhar dete hain.

```text
11:50 -> 12:20   stay 30                               -> 20
07:30 -> 07:30   stay 0                                -> 20
```

**Kyun ye example?** Pehla ghadi par ek ghante ka nishaan paar karta hai, jo hamare minutes ko jaanchta hai. Doosra 0 minute wali stay hai.

Haath se chalaane ke liye pehla sample lenge: isme chhe cars me ye saare cases hain.

Kuch observations:

- `HH:MM` aadhi raat ke baad `HH × 60 + MM` minute hai. `09:50` `590` hai, `950` nahi.
- Stay aise do numbers ka farq hai.
- "Har shuru hua aadha ghanta" matlab **upar** round karna: aadhe ghante `ceil(extra / 30)` hain.
- Poore numbers ke saath, `ceil(x / 30)` `(x + 29) / 30` hai.

### Brute force

Sabse seedha idea ghadi par chalta hai. Har car ke liye minute ek-ek karke gino; minute `61`, `91`, `121` aadi par naya aadha ghanta shuru hota hai, to `10` jodo.

```python
fee = 20
for minute in range(1, end - start + 1):
    if minute > 60 and (minute - 61) % 30 == 0:
        fee += 10
```

Ye sahi hai, aur kahani ko kareeb se follow karta hai. Par ek hi car ke liye ye `1439` kadam le sakta hai, aur `61` aur `% 30` me galti karna aasan hai. Ek formula wahi kaam karta hai.

### Optimal

Times ko minutes me badlo, stay nikaalo, aur upar round karo. Pehle sample par index 0 se shuru karte hain:

- Car 0: `09:00` `540` hai, `09:40` `580`. Stay `40`, `60` tak: fees `20`.
- Car 1: `615` se `675`. Stay `60`: fees `20`.
- Car 2: `710` se `740`. Stay `30`: fees `20`.
- Car 3: `840` se `931`. Stay `91`, extra `31`, `(31 + 29) / 30 = 2`: fees `40`.
- Car 4: `1085` se `1295`. Stay `210`, extra `150`, `(150 + 29) / 30 = 5`: fees `70`.
- Car 5: `450` se `450`. Stay `0`: fees `20`.

```python
def fee_for(stay):
    if stay <= 60:
        return 20
    extra = stay - 60
    halves = (extra + 29) // 30
    return 20 + 10 * halves
```

Ek galat raasta jo dekhne laayak hai: `11:50` ko number `1150` aur `12:20` ko `1220` padhna lalchaata hai. Farq `70` aata hai, to car `20` ki jagah `30` deti hai. Doosri fisalan hai `extra // 30`, jo neeche round karta hai: tab car 3 `40` ki jagah `20 + 10 = 30` deti hai. **Seekh: ghadi ke time ke saath maths karne se pehle use ek unit (minutes) me badlo. Aur jab kahani "shuru" kahe, to upar round karo.**

## Code likho

Agar examples aur formula ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har time `h × 60 + m` me badla? Haan, `minutesOf` me.
- Kya hum jaane me se aana ghata rahe hain, isi kram me? Haan, isliye stay kabhi negative nahi.
- Kya theek `60` ki stay `20` ki hai? Haan, test `stay <= 60` hai.
- Kya `61` ki stay `30` ki hai? Haan, `(1 + 29) / 30 = 1`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam "shuru" aur ghadi ko sahi padhne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte hue dekhte hain: har car ke liye dono times, minutes me stay aur fees dikhti hai.

[[visual:parking-fee-dry-run]]

### Time complexity kya hai?

Har car ko tay ginti ke kadam chahiye, isliye Time complexity `O(n)` hai.

### Space complexity kya hai?

Lautaye jaane wale fees ke array ke liye `O(n)`, plus input arrays.

### Dilchasp observations

- Ghadi ke times me mili-juli units hain: 60 minute ke ghante. Minutes me ek conversion pareshaani hata deta hai.
- `(x + 29) / 30` `x / 30` ko upar round karne ka poore number wala tareeka hai. Aam taur par, `(x + b - 1) / b`.
- Tay pehla slab (pehla ghanta) bijli ke bill ke pehle slab wala hi idea hai.

### Aam galtiyan

- `HH:MM` ko `HHMM` padhna.
- Aadhe ghanton ko neeche round karna.
- `0` minute ki stay ko free chhod dena.
- Aadhe ghante minute `60` ki jagah minute `0` se ginna.

### Hamare tests kaunse edge cases jaanchte hain

`0`, `1`, `60`, `61`, `90`, `91`, `120` aur `121` minute ki stays, ghante ka nishaan paar karti stays, din ka pehla aur aakhri minute, `1439` minute ki sabse lambi stay, aur `5 · 10^4` cars.

### Interview follow-ups

- "Cars agle din ja sakti hain." Jab jaana aane se pehle ho, to jaane ke minutes me `1440` jodo.
- "Din ki fees 200 par rok do." Fees aur `200` me se chhota lo.

**Reflection naye idea ko purane se jodta hai: ghadi ka time do units me do numbers hai, aur har "shuru hua" rule ke liye wahi upar round karne ki trick chalti hai.**
