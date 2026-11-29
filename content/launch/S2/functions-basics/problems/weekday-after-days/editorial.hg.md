## Samasya

**Dinon ke number 0 (Monday) se 6 (Sunday) tak hain. Har sawaal me aaj day `d` hai aur hum `k` din aage jaate hain, jahan `k` 10^18 tak ho sakta hai. Us din ka naam print karo, number ke liye function `dayAfter(d, k)` aur naam ko text ki tarah lautane wale function `dayName(d)` ki madad se.**

```text
Input                    Output
3                        Monday
0 0                      Sunday
4 9                      Monday
6 1000000000000000000
```

Monday plus 0 din Monday hai. Friday plus 9 din Sunday hai. Sunday plus 10^18 din Monday hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan teen sawaal maayne rakhte hain: "Kaunsa din 0 hai?", "`k` kitna bada ho sakta hai?" aur "Aakhri din ke baad kya aata hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **sawaal** milte hain, har line me ek, har ek me do numbers `d` aur `k`.
- `d` ek **0 se 6 tak ka day number** hai, aur **0 Monday hai**, Sunday nahi.
- `k` **0** ho sakta hai aur **10^18 jitna bada** bhi.
- Har sawaal ke liye hum **naam print karte hain, number nahi**: `Monday`, `Tuesday` waghera.
- Samasya **do kaam ke functions** maangti hai. `dayAfter` ginti karta hai aur number lautata hai. `dayName` us number ko text banata hai. Ye naya hai: ab tak hamare functions number ya true/false lautate the; `dayName` **text ka ek tukda lautata hai**.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
int dayAfter(int d, long long k) {
    // return the day number (0 to 6) k days after day d
}

string dayName(int d) {
    // return "Monday" for 0, ..., "Sunday" for 6
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai aur bahar kya aata hai, aur `solve()` `dayName(dayAfter(d, k))` print karega.

### Input ke baare me sawaal

- Kya `d` 6 ho sakta hai? **Haan**, Sunday.
- Kya `k` 0 ho sakta hai? **Haan**, aur jawab aaj ka din hai.
- Kya `k` 7 se bada ho sakta hai? **Haan**, bahut bada: 10^18 tak.
- Kya `k` 32-bit `int` me aata hai? **Nahi.** `int` 2147483647 par ruk jaata hai. Hume C++ me `long long` aur Java me `long` chahiye.

> **Note:** `k` ka type koi chhoti baat nahi. Java me 10^18 par `Integer.parseInt` error deta hai aur program ruk jaata hai. C++ me 10^18 ko `int` me padhna fail hota hai aur baaki input kho jaata hai.

### Output ke baare me sawaal

- Har line par ek naam, sawaalon ke kram me.
- Pehla letter capital, baaki chhote: `Wednesday`, `wednesday` nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4 9   ->  Sunday
```

**Kyun ye example?** Ye ek seedha random case hai. Friday plus 9 din: ek poora hafta wapas Friday par laata hai, aur 2 din aur Sunday dete hain.

```text
6 1   ->  Monday
```

**Kyun ye example?** Ye hafte ka kinara hai. Sunday 6 hai, aur `6 + 1 = 7`, jo koi day number nahi. Hafte ko 0, yaani Monday par wapas **ghoomna** hoga.

```text
0 0   ->  Monday
```

**Kyun ye example?** Koi din nahi beetta. Ye jaanchta hai ki `k = 0` aaj ka din deta hai, aur hamari naam ki table sach me Monday se shuru hoti hai.

Haath se chalane ke liye hum pehla sample lenge: isme `k = 0`, ek normal case, aur ek bahut bada `k` hai jo ghoomta hai.

Kuch observations:

- **7** din baad hum phir usi din par hote hain. To 7 din, 14 din ya 700 din kuch nahi badalte.
- Matlab sirf **poore hafte nikaalne ke baad jo bacha** wo maayne rakhta hai: `k % 7`, 0 se 6 ke beech ka number.
- `d + k % 7` zyada se zyada `6 + 6 = 12` hai. Ek aur `% 7` use wapas 0 se 6 me le aata hai.

### Brute force

Sabse seedha idea: ek-ek din aage chalo, `k` baar.

```python
day = d
for _ in range(k):
    day += 1
    if day == 7:
        day = 0
```

Ye sahi hai, aur calendar par hum aise hi ginte hain. Par `k` 10^18 ho sakta hai. Ek second me ek arab kadam bhi chalein to 30 saal se zyada lagenge. Hume poore hafte chhodne honge.

### Optimal

**Key insight: hafta har 7 din me dohraata hai, isliye `k` din aage jaana `k % 7` din aage jaane jaisa hi hai.**

```python
def day_after(d, k):
    step = k % 7
    target = (d + step) % 7
    return target
```

Ab naam. Function number jitni aasani se text bhi lauta sakta hai. `if` aur `return` ki chain kaafi hai:

```python
def day_name(d):
    if d == 0:
        return "Monday"
    if d == 1:
        return "Tuesday"
    # ... and so on up to 5 ...
    return "Sunday"
```

Har `return` function ko turant khatam karta hai, isliye sirf ek naam wapas aata hai.

Chalo pehle sample par haath se chalate hain, pehle sawaal se shuru karke:

- `0 0`: `step = 0 % 7 = 0`, `target = (0 + 0) % 7 = 0`, `dayName(0)` `Monday` hai.
- `4 9`: `step = 9 % 7 = 2`, `target = (4 + 2) % 7 = 6`, `dayName(6)` `Sunday` hai.
- `6 1000000000000000000`: `step = 10^18 % 7 = 1`, `target = (6 + 1) % 7 = 0`, `dayName(0)` `Monday` hai.

> **Note:** Pehle `k % 7` lene se numbers chhote bhi rehte hain. `k = 10^18` ke saath `d + k` bhi 64 bits me aa jaata hai, par `d + k % 7` kabhi 12 se zyada nahi hota, to uske baare me sochna hi nahi padta.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar `d + k % 7` likh kar ruk jaate hain. `6 1` aazmao: ye 7 deta hai. `return "Sunday"` par khatam hone wali `if` chain me 7 aakhri line tak gir jaata hai aur `Sunday` print hota hai, jabki sahi jawab `Monday` hai. **Seekh: jab kisi value ko ek range me rehna ho, sabse bada case jaancho. Yahan `6 + 6 = 12` dikhata hai ki ek aur `% 7` chahiye.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `k` ko `long long` / `long` me padha? Haan.
- Kya aakhri `% 7` hai, taaki `target` hamesha 0 se 6 ho? Haan.
- Kya `dayName(0)` `Monday` lautata hai, aur `dayName(6)` `Sunday`? Haan.
- Kya `dayName` ka har raasta koi naam lautata hai? Haan: aakhri line `Sunday` lautati hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `k` kaise chhota hota hai, din kaise ghoomta hai, aur kaunsa naam wapas aata hai.

[[visual:weekday-after-days-dry-run]]

### Time complexity kya hai?

Har sawaal do `%` aur `dayName` me zyada se zyada saat tulna karta hai. To har sawaal `O(1)` hai aur kul time complexity `O(t)` hai. Brute force har sawaal ke liye `O(k)` hai, jo 10^18 ke liye bekaar hai.

### Space complexity kya hai?

`O(1)` extra. Output ka text `O(t)` naam hai.

### Dilchasp observations

- `%` dinon ki seedhi line ko 7 ka **gol chakkar** bana deta hai. Yahi trick ghadi ke ghanton (`% 12`) ya table ke chaaron taraf seats ke liye bhi chalti hai.
- `dayName` dikhata hai ki function ki return value **text** bhi ho sakti hai. Bulane wala use kisi bhi value ki tarah print karta hai.
- Kaam ko do hisson me todne (pehle number, phir naam) se har function ko alag se test kar sakte hain.

### Aam galtiyan

- `k` ko `int` me padhna. Java crash hota hai, C++ kachra padhta hai.
- Naam ki table Sunday se shuru karna, kyunki kai calendar aisa karte hain. Tab har jawab ek din pehle aata hai.
- Aakhri `% 7` bhool jaana. Sunday plus ek din `Sunday` print karta hai.
- Naam galat likhna, jaise `Wedensday`. Judge letter-dar-letter milata hai.

### Edge cases jo hamare tests jaanchte hain

`k = 0` ke saath har din, Sunday plus ek din, poore hafte, har wo case jahan `d + k % 7` 7 ya usse zyada ho, 2147483647 ke theek baad wala `k`, sabse bada `k = 10^18`, aur ek saath 2·10^4 sawaal.

### Interview follow-ups

- "Kya peeche ja sakte ho, aaj se `k` din pehle?" `(d - k % 7 + 7) % 7` lo, taaki result kabhi 0 se neeche na jaaye.
- "Agar aaj ka din number ki jagah naam me diya ho?" Ulta auzaar likho, `dayNumber(name)`, waisi hi `if` chain se.

**Reflection naye idea ko purane se jodta hai: hafte ka chakkar bas S1 ka `%` hai, aur naam lautana bas ek value lautana hai, is baar wo value text hai.**
