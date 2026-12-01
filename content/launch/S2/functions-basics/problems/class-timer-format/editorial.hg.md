## Samasya

**Deewar ka timer sirf minutes ginta hai. Har reading `m` ko clock ki tarah `H:MM` me print karo: poore hours bina extra zero ke, ek colon, aur bache hue minutes theek 2 digits me. Ye kaam ek void function `printTime(m)` ke andar karo.**

```text
Input          Output
3              1:05
65             0:00
0              10:00
600
```

`65` minutes matlab 1 poora ghanta aur 5 minutes bache, aur 5 ko `05` likhte hain. `0` ka matlab `0:00`. `600` theek 10 ghante hain, isliye minutes wala hissa `00` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sawaal jawab ke **format** ke baare me hain, aur format ki galtiyan hi sabse zyada tests fail karti hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **readings** milti hain, har line me ek number.
- Har reading **minutes** ki ek ginti `m` hai.
- Har reading ke liye hum `H:MM` form me **ek line** print karte hain.
- **Hours** me koi extra zero nahi: `1:05`, kabhi `01:05` nahi.
- **Minutes** hamesha **2 digits** me: `1:05`, kabhi `1:5` nahi.
- Samasya ek **void function** maangti hai. Void function ek kaam karta hai, yahan ek line print karna, aur koi value wapas nahi deta. Ye naya hai: ab tak hamare functions ek number return karte the.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
void printTime(int m) {
    // print m as H:MM, then a new line
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek number), bahar kya aata hai (kuch return nahi hota, ek line print hoti hai), aur ise kaun bulata hai (`main`, har reading ke liye ek baar).

### Readings ke baare me sawaal

- Kya reading zero ho sakti hai? **Haan**. Tab `0:00` print hona chahiye.
- Kya negative ho sakti hai? **Nahi**. Sabse chhoti reading `0` hai.
- Kitni badi ho sakti hai? **10^6 tak.** Ye aaraam se `int` me aa jaati hai.
- Kya ek ghante se kam ho sakti hai? **Haan**, aur tab hours wala hissa `0` hota hai.

> **Note:** "Kitni badi ho sakti hai?" yahan ek alag wajah se zaroori hai. `10^6` minutes matlab `16666` ghante, to hours wale hisse me 5 digits ho sakte hain. Asli clock ki tarah ye mat maano ki hours me zyada se zyada 2 digits honge.

### Output ke baare me sawaal

- Har reading ke liye ek line, input ke kram me.
- Theek ek colon, koi space nahi.
- Minutes wala hissa `00` se `59` ke beech hota hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
125   ->  2:05
```

**Kyun ye example?** Ye normal case hai: kuch ghante aur thode minutes. Isme leading zero bhi chahiye, kyunki 5, 10 se kam hai.

```text
59    ->  0:59
```

**Kyun ye example?** Ye ek ghante se kam hai, isliye hours wala hissa `0` hai, aur minutes me pehle se 2 digits hain.

```text
600   ->  10:00
```

**Kyun ye example?** Minutes wala hissa `0` hai, jo `00` print hona chahiye, aur hours me 2 digits hain, jo waise hi rehne chahiye.

Haath se chalane ke liye hum `125` lenge. Isme dono hisse hain aur leading zero bhi chahiye.

Kuch observations:

- Ek ghanta **60** minutes ka hai, to asal me hum `m` ko 60 ke groups me baant rahe hain.
- Poore groups ki ginti hours hai. Jo hissa ek group nahi bhar paata, wo minutes hai.
- Minutes wala hissa hamesha `0` se `59` ke beech hota hai, to usme 1 ya 2 digits hote hain. Sirf 1 digit wale case me extra kaam hai.

### Brute force

Sabse seedha idea: baar-baar 60 minutes ghatao, aur gino ki kitni baar ghata sakte ho.

```python
hours = 0
while m >= 60:
    m -= 60
    hours += 1
# now m holds the minutes left over
```

`125` par: 60 ghatao, bache `65`, hours `1`. Phir 60 ghatao, bache `5`, hours `2`. Ab `5 < 60`, to ruk jaate hain: `2` ghante aur `5` minutes.

Ye sahi hai. Par `m = 10^6` ke liye loop **ek hi** reading par `16666` baar chalta hai, aur readings `5·10^4` tak ho sakti hain. Ye lagbhag 800 million kadam hain, bahut dheema.

### Optimal

Baar-baar 60 ghatana theek wahi hai jo **division** karta hai. Stage S1 se hum do operators jaante hain:

- `m / 60` (Python me `m // 60`) batata hai ki `m` me 60 kitni poori baar aata hai: ye **hours** hain.
- `m % 60` batata hai ki uske baad kya bacha: ye **minutes** hain.

To todna ek-ek kadam ka kaam hai. Ab print karna. Agar `minutes < 10` hai, to pehle ek `0` print karo, phir minutes. Warna minutes ko waise hi print karo.

```python
def print_time(m):
    hours = m // 60
    minutes = m % 60
    if minutes < 10:
        print(f"{hours}:0{minutes}")
    else:
        print(f"{hours}:{minutes}")
```

Chalo `125` par haath se chalate hain, line-dar-line:

- `hours = 125 // 60 = 2`, kyunki 125 me 60 do baar aata hai.
- `minutes = 125 % 60 = 5`, kyunki `125 - 2 * 60 = 5`.
- Kya `5 < 10`? Haan. Pehle `2`, phir `:0`, phir `5` print karo: line `2:05` banti hai.

> **Note:** Void function ki koi `return` value nahi hoti, to hum "jawab main me print" nahi kar sakte. Function khud print karta hai. `main` sirf padhta hai aur bulata hai. Isiliye statement `printTime` kehta hai, `getTime` nahi.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar `minutes = m / 60` likh dete hain, kyunki "minutes 60 se bhaag dene se aate hain". `125` par ye `2:02` deta hai. Division **groups ki ginti** deta hai, aur remainder deta hai ki **kya bacha**. **Seekh: `/` jawab deta hai "kitne poore group?", `%` jawab deta hai "kitna bacha?". Operator chunne se pehle sawaal ko shabdon me bolo.**

Doosra galat raasta: dono hisson ko pad karna, jaise `%02d:%02d`. Ye `02:05` print karta hai, jabki statement ne hours bina extra zero ke maange the. **Seekh: har hisse ke format ke niyam alag-alag padho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya function `void` hai, aur kya wo theek ek line print karta hai, aakhir me new line ke saath? Haan.
- Hours `/` se aur minutes `%` se, ulta nahi? Haan.
- Kya `0` sirf tab lagta hai jab minutes 10 se kam hon? Haan, isliye `10` waise hi `10` print hota hai, `010` nahi.
- Kya hours waise hi print hote hain, bina padding ke? Haan.

[[code-tabs]]

C me `printf("%d:%02d", ...)` yahi kaam karta hai: `%02d` ka matlab "kam se kam 2 digits, kami ho to aage zero bharo". Ye trick jaanna achha hai, par pehle pakka karo ki `if` khud likh sakte ho.

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: todna, leading zero ki jaanch, aur print hui line.

[[visual:timer-dry-run]]

### Time complexity kya hai?

Har reading me ek division, ek remainder aur ek print hota hai, to har reading `O(1)` hai aur kul time complexity `O(t)` hai. Brute force har reading par `O(m / 60)` hai, isiliye humne loop ki jagah `/` aur `%` lagaya.

### Space complexity kya hai?

`O(1)` extra. Hum sirf abhi wali reading ke `hours` aur `minutes` rakhte hain.

### Dilchasp observations

- `/` aur `%` hamesha jodi me aate hain: `m = hours * 60 + minutes`. Kisi bhi jawab ko aise jaanch sakte ho: `2 * 60 + 5 = 125`.
- Void function tab sahi auzaar hai jab kaam "kuch karna" ho, jaise print karna, aur kisi ko value wapas nahi chahiye.
- Yahi todna seconds se minutes, din se hafte, ya paise se rupaye me bhi chalta hai. Sirf 60 badalta hai.

### Aam galtiyan

- Leading zero bhool jaana, to `65` ka `1:5` print hota hai.
- Minutes ke liye `m / 60` lagana, to `65` ka `1:01` print hota hai.
- Hours ko pad karna, to `65` ka `01:05` print hota hai.
- Jin minutes me pehle se 2 digits hain unke aage bhi `0` lagana, to `70` ka `1:010` print hota hai.
- New line bhool jaana, to saare jawab ek hi line me aa jaate hain.

### Edge cases jo hamare tests jaanchte hain

Zero minutes, poore ghante se theek pehle aur baad ki readings (`59`, `60`, `61`), `0` se `9` tak ke minutes jinhe padding chahiye, hours ka 1 digit se 2 digits hona (`599`, `600`), sirf poore ghante, sabse badi reading `10^6`, aur `5·10^4` readings wale lambe inputs.

### Interview follow-ups

- "Seconds ko `H:MM:SS` me print karo." Do baar todo: pehle 3600 se hours, phir bache hue ko 60 se.
- "Ulta karo: `H:MM` padho aur minutes print karo." Hours ko 60 se guna karo aur minutes jodo.

**Reflection naye idea ko purane se jodta hai: stage S1 ke `/` aur `%` ab ek function ke andar hain jise baar-baar bula sakte hain, aur ye function return karne ki jagah print karta hai.**
