## Samasya

**Ek zone letter `z` aur grams me parcel ka wazan `g` (1 se 30000). Base charge `A` ke liye 40, `B` ke liye 60 aur `C` ke liye 90 hai. Pehle 500 g ke upar har shuru hue 500 g ke liye 10 rupaye jodo. Koi aur letter ho to `INVALID` chhapo.**

```text
Input:  B 1200
Output: 80
```

Ye problem chapter ke 3 tools ko jodti hai. Ek `switch` kuch exact letters ke liye ek value chunta hai. Ek `default` har us letter ko pakadta hai jo unme se nahi hai. Aur ek integer ceiling "har shuru hua 500 g" ko ek number me badalti hai. Har tool ka apna classic bug hai: gayab `break`, gayab `default`, aur neeche round karna jahan rule upar round karne ko kehta hai.

## Samasya samjho

**Input.** Ek line me ek capital letter aur ek poora number. Starter ne unhe pehle se `z` (ek `char`, ya Python aur JavaScript me 1 letter ki string) aur `g` (ek `int`) me padh liya hai.

Code likhne se pehle sawaal poochho:

- Bilkul 500 g ka parcel kitna deta hai? Sirf base charge. Base pehle 500 g ko cover karta hai.
- 501 g kitna deta hai? Base + 10. 501 g se 1000 g wala step shuru ho gaya hai, isliye uska poora charge lagta hai.
- 1000 g kitna deta hai? Abhi bhi base + 10. Doosra step 1001 g par hi shuru hota hai.
- `D`, `Q` ya `Z` ka kya? Ye zones nahi hain. `INVALID` chhapo aur kuch nahi.

**Output.** Ek line: rupayon ka ek poora number, ya `INVALID`.

**Process.** Letter se base charge dhoondo, ya `INVALID` ke saath ruk jao. Phir 500 g ke upar shuru hue steps gino, aur har ek ke 10 rupaye jodo.

> **Note:** "Har shuru hua 500 g" wahi hai jo "poore steps tak upar round karo". Maths me ye `over / 500` ki ceiling hai. Integers ke saath, `over >= 0` ke liye, ceiling `(over + 499) / 500` hai. Ye trick tum casting wale chapter me buses aur packets ke saath mil chuke ho.

## Hal tak pahuncho

Chalo kuch parcels ka daam haath se nikaalte hain.

**Udaharan 1:** `B 1200` → `80`

Kyun ye example? Ye pehla sample hai. `B` ka base 60 hai. Parcel 500 g se 700 g zyada hai: 1 poora step aur 1 shuru hua step, yaani 2 steps. `(700 + 499) / 500` matlab `1199 / 500`, jo integer division me 2 hai. Isliye 60 + 20 = 80. Jo code neeche round karta hai, use sirf 1 step milta hai aur wo 70 chhapta hai.

**Udaharan 2:** `A 501` → `50`

Kyun ye example? Ye doosra sample hai. Ye pehle extra step me 1 g andar hai, aur wo step ginta hai. Ye zone `A` ko bhi test karta hai. Agar `case 'A'` me `break` nahi hai, to code `case 'B'` me gir jaata hai aur base 60 use karta hai.

**Udaharan 3:** `C 1000` → `100`

Kyun ye example? 500 g zyada matlab bilkul 1 step. `(500 + 499) / 500` matlab `999 / 500`, jo 1 hai. 499 ki jagah 500 jodne se 2 aata, jo 1 step zyada hai.

**Udaharan 4:** `Q 300` → `INVALID`

Kyun ye example? Ek galat letter. `default` ke bina `switch` kuch nahi karta, base 0 hi rehta hai, aur code `0` chhapta hai, ek aise zone ka daam jo hai hi nahi.

**Observations.**

- Letter sirf base decide karta hai. Wazan ka rule har zone ke liye same hai.
- Letter ki sirf 3 exact values hain. Yahi `switch` ka ishara hai.
- Halke parcels ke liye `over = g - 500` 0 ya negative ho sakta hai. Tab koi extra nahi, isliye hum steps sirf tab nikaalte hain jab `over > 0`.
- Sabse bada charge 90 + 59 × 10 = 680 hai, isliye `int` kaafi se zyada hai.

### Brute force

Counter clerk ki tarah karke dikhao: base ko ek chhoti table me dekho, phir parcel ko 500 g ke boxes se, ek ek karke, dhako.

```text
READ z, g
IF z is not A, B or C: PRINT "INVALID" and stop
charge ← base of z
covered ← 500
WHILE covered < g:
    covered ← covered + 500
    charge ← charge + 10
PRINT charge
```

Har naya box 10 rupaye jodta hai, isliye shuru hua step kabhi nahi chhootta. Par isme loop chahiye, jo course me baad me aata hai, aur 30000 g ke parcel ke liye ye 59 rounds tak chalta hai. Ye accha checker hai, abhi submit karne wala code nahi.

### Optimal

```text
READ z, g
valid ← true
SWITCH z:
    CASE 'A': base ← 40, break
    CASE 'B': base ← 60, break
    CASE 'C': base ← 90, break
    DEFAULT: valid ← false
IF NOT valid: PRINT "INVALID" and stop
over ← g - 500
steps ← 0
IF over > 0: steps ← (over + 499) / 500
PRINT base + 10 × steps
```

Python me classic `switch` nahi hai, isliye wahi choice `z` par ek `if` / `elif` ladder hai. Idea same hai.

**Ek galat mod: gayab `break`.** Agar `case 'A': base = 40;` me `break` nahi hai, to computer case ke end par nahi rukta. Wo seedha `case 'B'` me chala jaata hai aur `base = 60` kar deta hai. Tab zone `A` ka har parcel 20 rupaye zyada deta hai. Code compile hota hai, aur zones `B` aur `C` abhi bhi sahi dikhte hain, isliye sirf `A` wala test ise dikhata hai.

> **Note:** `switch` me `case` ek shuruaat ki jagah hai, koi dabba nahi. Computer milte hue `case` par koodta hai aur neeche chalta rehta hai jab tak `break` ya end na mile. Har case ke baad `break` lagao, jab tak tum sach me 2 cases ko ek hi code share nahi karwana chahte.

**Ek aur galat mod: neeche round karna.** `steps = over / 500` likhna saada integer division use karta hai, jo remainder gira deta hai. `B 1200` ke liye `700 / 500` 1 hai, aur 200 g ka shuru hua step muft chala jaata hai.

**Teesra galat mod: koi `default` nahi.** Iske bina galat letter kisi case se match nahi karta. Base apni pehli value par rehta hai, aur code `INVALID` ki jagah daam chhap deta hai.

## Code likho

Submit se pehle ye check karo:

- Kya har `case` `break` se khatam hota hai?
- Kya ek `default` hai jo letter ko galat mark karta hai?
- Kya tum `INVALID` chhap kar ruk jaate ho, bina daam chhape?
- Kya extra sirf tab nikalta hai jab `over > 0`?
- Kya tum `(over + 499) / 500` se upar round karte ho, 499 use karke, 500 nahi?
- C me, kya `scanf(" %c %d", ...)` me `%c` se pehle space hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `B 1200`, par dry-run karte hain.

[[visual:courier-dry-run]]

| Step | z | g | base | over | steps | ans |
|---|---|---|---|---|---|---|
| read | B | 1200 | – | – | – | – |
| zone | B | 1200 | 60 | – | – | – |
| steps | B | 1200 | 60 | 700 | 2 | – |
| total | B | 1200 | 60 | 700 | 2 | 80 |

`switch` `case 'B'` par koodta hai aur uske `break` par rukta hai. 700 g zyada se 2 shuru hue steps bante hain, aur 60 + 20 = 80 chhapta hai.

Ab tez kone test karo: 500 aur 501, 1000 aur 1001, 1 g aur 30000 g, har zone ek baar, aur 2 galat letters. Ye set saare 3 galat mod pakad leta hai.

**Time complexity (samay) kya hai?** `switch` aur formula ke liye O(1): kuch steps, wazan kuch bhi ho. Brute force O(g) hai, kyunki wo har round me 500 g ka 1 box jodta hai.

**Space complexity kya hai?** O(1): kuch `int` values aur 1 letter.

**Dilchasp observations.**

- 1 se upar har `g` ke liye `(g - 1) / 500` hamare formula jitne hi steps deta hai, `g <= 500` ke liye bhi. Ye chhota hai, par samjhana mushkil hai, isliye guard wala version padhne wale ke liye zyada saaf hai.
- `valid` flag 2 kaamon ko alag rakhta hai: `switch` sirf decide karta hai, aur uske baad wala `if` sirf react karta hai.
- Courier companies sach me shuru hue slabs se daam lagaati hain. 501 g ka parcel 1000 g ka paisa deta hai.

**Aam galtiyan.**

- Gayab `break`, jisse ek zone ko doosre zone ka base milta hai.
- Koi `default` nahi, jisse galat letter ko daam mil jaata hai.
- `over / 500`, jo neeche round karta hai.
- `(over + 500) / 500`, jo exact multiples par 1 step zyada ginta hai.
- `char` par C++ ya Java `switch` me double quotes wala `"A"` use karna. `char` ko `'A'` chahiye.

> **Note:** C++ me `switch` poore numbers aur `char` values par chalta hai, strings par nahi. Java me ye `String` par bhi chalta hai, aur JavaScript me kisi bhi cheez par. Yahan `z` C, C++ aur Java me ek `char` hai, isliye cases single quotes use karte hain.

**Related problems.** `lift-capacity-check` wo saada limit check hai jis par ye problem banti hai. `middle-of-three` ek aur problem hai jisme checks ka order jawab decide karta hai.

**Interview follow-up.** Counter ab chhote letters bhi leta hai, isliye `b 1200` ka daam 80 hona chahiye. `switch` kaise badloge? 2 cases ko ek hi code par rakho, unke beech bina `break` ke: `case 'b': case 'B': base = 60; break;`. Ye wo ek jagah hai jahan jaan boojh kar neeche girna kaam ka hai.

**Har case ke baad `break` aur baaki ke liye `default` wala `switch` use karo, aur "har shuru hua step" ko `(over + 499) / 500` me badlo.**
