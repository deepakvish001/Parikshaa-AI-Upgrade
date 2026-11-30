## Samasya

**Input ki har line `first last city` hai, single spaces ke saath, aur letters kisi bhi case me ho sakte hain. Har line ko `LAST, First (city)` ki tarah print karo: last name capitals me, first name me sirf pehla letter capital, aur city bilkul waise hi jaise type hui. Function `makeCard(line)` likho.**

```text
Input                 Output
3                     VERMA, Aman (delhi)
aMaN verMA delhi      NAIR, Priya (Kochi)
PRIYA nair Kochi      SHARMA, Rahul (pune)
rahul SHARMA pune
```

`verMA` ban jaata hai `VERMA`, `aMaN` ban jaata hai `Aman`, aur `delhi` `delhi` hi rehta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jab input poori lines me aaye, to poochho ki spaces theek kaise diye gaye hain. Jawab tay karta hai ki line ko kaise todoge.

Chalo statement ko uske **key hisson** me todte hain:

- Hum `n` padhte hain, phir **`n` poori lines**.
- Har line me **teen words** hain: first name, last name, city, isi kram me.
- Card **kram badal deta hai**: pehle last name, phir first name, phir city.
- Teen words ke teen alag niyam: **sab capitals**, **pehla capital aur baaki small**, aur **koi badlaav nahi**.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string makeCard(const string& line) {
    // split line into first, last, city
    // return "LAST, First (city)"
}
```

Function ko ek line milti hai aur wo ek line lautata hai. Lines padhna `main` ka kaam hai.

### Input ke baare me sawaal

- Words kaise alag hain? **Theek ek space se.** Shuru ya aakhir me koi space nahi.
- Kya word me ek letter ho sakta hai? **Haan**. `k` ek sahi first name hai.
- Kya letters mixed case me ho sakte hain? **Haan**, kisi bhi word me.
- Kya city me space ho sakta hai? **Nahi**. Wo ek word hai.

> **Note:** "Kya input poori lines me hai?" sabse zyada C++ me maayne rakhta hai. `cin >> n` ke baad, pehli line ko khatam karne wala new line abhi bhi intezaar kar raha hai. Agar turant `getline` bulaoge, to wo line ka wahi khaali bacha hissa padhkar `""` dega. Isliye pehle ek extra `getline` se use kha lo.

### Output ke baare me sawaal

- Har input line ke liye ek card, usi kram me.
- Punctuation tay hai: last name ke baad comma aur space, `(` se pehle ek space, aur aakhir me `)`.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
rahul SHARMA pune    ->  SHARMA, Rahul (pune)
```

**Kyun ye example?** Ye sabse aasan case hai: har word pehle se ya to poora small hai ya poora capital. Naya kram aur punctuation saaf dikhta hai.

```text
aMaN verMA delhi     ->  VERMA, Aman (delhi)
```

**Kyun ye example?** Words ke andar mixed case. First name ko apna capital `M` khona hai, to "sirf pehla letter capital karo" kaafi nahi; baaki letters ko small bhi karna hai.

```text
k b MYSURU           ->  B, K (MYSURU)
```

**Kyun ye example?** Ek letter wale naam, aur capitals me city jo capitals me hi rehni chahiye. Jo code city ko "theek" karta hai wo yahan fail hota hai.

Kuch observations:

- Line me hamesha teen words hain, to **spaces se todne** par theek `first`, `last` aur `city` milte hain.
- Har word ka apna chhota kaam hai. Do helpers kaafi hain: **`upperWord`** (sab capitals) aur **`titleWord`** (pehla capital, baaki small).
- City jaisi hai waisi copy hoti hai. **Kuch na karna bhi ek niyam hai.**

### Brute force

Hum line ko character-dar-character chal sakte hain: pehla space dhoondho, phir doosra space, index se teen hisse kaato, aur har letter ka case character codes se badlo (small letter ke liye `ch - 32`).

Ye chalta hai, par lamba hai aur har index par off-by-one galti ka mauka hai. Bhasha pehle se todne aur case badalne ke auzaar deti hai.

### Optimal

Line todo, do words badlo, aur card banao:

```python
def make_card(line):
    first, last, city = line.split()
    card = last.upper() + ", " + first[0].upper() + first[1:].lower() + " (" + city + ")"
    return card
```

C++ me hum `stringstream` se todte hain: `stringstream ss(line); ss >> first >> last >> city;`. Java me `StringTokenizer` lete hain. Dono words ko waise hi padhte hain jaise `cin` padhta hai.

Chalo `aMaN verMA delhi` par haath se chalate hain:

- Todo: `first = "aMaN"`, `last = "verMA"`, `city = "delhi"`.
- `upperWord("verMA") = "VERMA"`.
- `titleWord("aMaN")`: index 0 ka `a` ban jaata hai `A`; `M`, `a`, `N` ban jaate hain `m`, `a`, `n`. Nateeja `"Aman"`.
- Card: `"VERMA" + ", " + "Aman" + " (" + "delhi" + ")"` = `"VERMA, Aman (delhi)"`.

> **Note:** Kuch tukdon ko ek baar `+` se jodna theek hai. "Kabhi `s = s + ...` nahi" wala niyam un loops ke liye hai jo badhti string par kai baar chalte hain. Yahan har card ek baar banta hai, aur saare cards `+=` ya `StringBuilder` se jama hote hain.

Ek galat raasta jo dekhna chahiye: C++ me learner `cin >> n;` likhta hai aur turant `getline` wala loop. Pehla `getline` khaali line deta hai, pehla card `, ()` print hota hai, aur aakhri student kabhi padha hi nahi jaata. **Seekh: `cin >> n` ke baad, pehle `getline` se pehle hamesha line ka baaki hissa kha lo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya C++ ne pehli line ka aakhri hissa khaya? Haan, loop se pehle ek `getline`.
- Kya `titleWord` baaki letters ko small karta hai? Haan.
- Kya city ko chhua nahi? Haan.
- Kya comma, spaces aur brackets bilkul sahi hain? Sample 1 se milao.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam lines ko surakshit padhne aur har word ko uska niyam dene me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: todna, card, aur print hui line.

[[visual:name-cards-dry-run]]

### Time complexity kya hai?

Har line ka har character ek baar padha aur ek baar likha jaata hai, to time complexity `O(total input length)` hai.

### Space complexity kya hai?

Words aur card ke liye `O(ek line ki lambai)`, aur print se pehle jama kiya output.

### Dilchasp observations

- `stringstream` ya `StringTokenizer` se line ko words me todna waisa hi hai jaise `cin` se words padhna.
- Achhe helpers se main function statement jaisa padhta hai: `upperWord(last)`, `titleWord(first)`, `city`.
- Java me `BufferedReader.readLine()` me bache new line ka masla nahi hai. Wo jaal sirf C++ me `cin >> n` ke baad `getline` ka hai.

### Aam galtiyan

- `cin >> n` ke baad new line khana bhool jaana.
- Sirf pehla letter capital karna aur `PRIYA` ko `PRIYA` hi chhod dena.
- City ke letters badal dena.
- Comma aur first name ke beech, ya `(` se pehle space bhool jaana.

### Edge cases jo hamare tests jaanchte hain

Ek letter wale naam, 25 letters ke words, har word capitals me, har word small letters me, words ke andar mixed case, aur 10000 lines.

### Interview follow-ups

- "Agar kisi ka middle name bhi ho to?" Line ke saare words padho; aakhri do last name aur city hain.
- "Agar words ke beech kai spaces ho sakte hon to?" `stringstream` ya `StringTokenizer` unhe pehle se chhod dete hain; `split(" ")` nahi chhodta.

**Reflection naye idea ko purane se jodta hai: `getline` aur `stringstream` milkar bas ek-ek line par chalaya gaya `cin` hai.**
