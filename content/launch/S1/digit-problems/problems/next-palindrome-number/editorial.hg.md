## Samasya

**0 se 10^6 tak ka ek poora number `n` padho. Wo sabse chhota palindrome chhapo jo `n` se strictly bada ho.**

```text
Input:  97
Output: 99
```

Palindrome dono taraf se ek jaisa padha jaata hai. Ek number check karna tum jaante ho: digit loop se ek copy ulto aur compare karo. Ye problem us check ke aas-paas ek search jodti hai. `n + 1` aazmao, phir `n + 2`, aur tab tak chalte raho jab tak check haan na kahe. Pehla haan hi jawab hai.

## Samasya samjho

**Input.** Ek poora number `n`, meter ki reading. Starter ne use padh liya hai.

- Kya jawab `n` se bada hona chahiye? **Haan, strictly.** Agar `n` 121 hai, to jawab 131 hai, 121 nahi.
- Kya `n` 0 ho sakta hai? **Haan.** Agla palindrome 1 hai. Har 1 digit wala number palindrome hai.
- Kya jawab 10^6 se bada ho sakta hai? **Haan.** 999999 aur 1000000 ke liye jawab 1000001 hai. Tumhari search 10^6 par nahi rukni chahiye.
- Kya kisi cheez ko 64 bits chahiye? **Nahi.** Hum jo sabse bada number aazmate hain wo 1000001 hai.

**Output.** Ek poora number: agla palindrome.

> **Note:** "Strictly bada" ka matlab `>` hai, `>=` nahi. Isliye search `n + 1` se shuru hoti hai. `n` se shuru karna ek alag problem hai, aur wo theek tab galat jawab deta hai jab `n` palindrome ho.

## Hal tak pahuncho

Chalo kuch readings ke liye haath se search karte hain.

**Udaharan 1:** `97` → `99`

Kyun ye example? Ye pehla sample hai aur ek chhoti search. 98 ulta 89 hai, isliye nahi. 99 ulta 99 hai, isliye haan. Jawab 99 hai, doosri koshish me mila.

**Udaharan 2:** `121` → `131`

Kyun ye example? Ye doosra sample hai, aur `n` khud palindrome hai. Use chhodna hai. 122 se 130 sab fail hote hain, jaise 125 ulta 521 hai. 131 chal jaata hai. Ye 10 koshishen hain.

**Udaharan 3:** `99` → `101`

Kyun ye example? Jawab me `n` se zyada digits hain. 100 ulta 1 hai, 100 nahi. 101 ulta 101 hai. Kuch khaas nahi chahiye: search 2 se 3 digits wali chhalaang apne aap paar kar leti hai.

**Udaharan 4:** `999999` → `1000001`

Kyun ye example? Ye sabse badi chhalaang hai. Jawab 10^6 se aage hai, jo sabse bada `n` hai. Jo loop sirf 10^6 tak ke numbers aazmata hai, use kuch nahi milta aur wo kuch nahi chhapta.

**Observations.**

- Search hamesha khatam hoti hai: 9, 99, 999, 9999 jaise numbers palindrome hain, isliye bada palindrome hamesha milta hai.
- Search chhoti hai. 10^6 tak ke har `n` ke liye jawab zyada se zyada 1100 steps door hai; sabse lamba gap 998899 se 999999 tak hai.
- Har koshish zyada se zyada 7 digits ka number ulatti hai. Isliye poori search zyada se zyada lagbhag 1100 × 7 chhote steps hai.
- Ye chapter `break` use nahi karta. Hum search ko ek `found` flag se rokte hain.

### Brute force

`n` ke baad ke numbers text ki tarah aazmao:

```text
m ← n + 1
WHILE text of m is not equal to text of m backwards:
    m ← m + 1
PRINT m
```

Python me ye `str(m) != str(m)[::-1]` hai. Hamara test tool ise jawab check karne ke liye use karta hai. Ye wahi jawab dhoondhta hai, par wo digit loop chhupa deta hai jo ye chapter sikhata hai.

### Optimal

```text
READ n
m ← n + 1
found ← false
WHILE NOT found:
    t ← m
    rev ← 0
    WHILE t > 0:
        rev ← rev × 10 + t % 10
        t ← t / 10
    IF rev == m: found ← true
    ELSE: m ← m + 1
PRINT m
```

Outer loop har koshish ke liye ek baar chalta hai. Inner loop `m` ki ek copy `t` ko ulat deta hai. Jab reverse match karta hai, `found` true ho jaata hai, `m` waisa hi rehta hai, aur outer loop khatam hota hai. Jab match nahi karta, `m` 1 aage badhta hai.

Copy kyun? Digit loop `t` ko 0 tak bhaag deta hai. Agar hum khud `m` ko ulatte, to jo number test kar rahe hain wahi kho dete.

**Ek galat mod: `n` se shuru karna.** Agar search `m = n` se shuru ho, to `n` = 121 ke liye pehli koshish 121 hai, jo palindrome hai, aur program 121 chhapta hai. Kahani kehti hai ki wo photo Javed ke paas pehle se hai. Har us `n` ke liye jo palindrome nahi hai, bug chhupa rehta hai, kyunki `n` fail hota hai aur search aage badh jaati hai. Sirf palindrome inputs use pakadte hain, isliye 7, 121 aur 45654 test karo.

**Ek aur galat mod: 10^6 ki upar ki seema.** Kuch log `for (m = n + 1; m <= 1000000; m++)` likhte hain, kyunki sabse bada `n` 10^6 hai. Par jawab `n` ki seema se bada ho sakta hai. 999999 aur 1000000 ke liye loop bina palindrome ke khatam hota hai aur kuch nahi chhapta.

> **Note:** Input ki seema jawab ki seema nahi hai. Search par upar ki seema lagane se pehle poochho ki sabse bada mumkin jawab kya hai. Yahan wo 1000001 hai.

## Code likho

Submit se pehle ye check karo:

- Kya search `n + 1` se shuru hoti hai?
- Kya `m` par koi upar ki seema nahi hai?
- Kya copy `t = m` aur `rev = 0` har koshish me naye bante hain?
- Kya check `rev` ko `m` se compare karta hai, `t` se nahi?
- Kya `m` sirf check fail hone par badhta hai, taaki `found` true hone par wo jawab rakhe?
- Kya jawab ek baar, outer loop ke baad, chhapta hai?

[[code-tabs]]

C me `found` ek `int` hai jo true ya false (1 ya 0) ki tarah use hota hai. JavaScript me `Math.floor(t / 10)` integer division karta hai.

## Jaancho aur seekho

Chalo code ko pehle sample, `97`, par dry-run karte hain.

[[visual:next-palindrome-dry-run]]

| Koshish | m | rev | rev == m? | kya hota hai |
|---|---|---|---|---|
| 1 | 98 | 89 | nahi | m 99 banta hai |
| 2 | 99 | 99 | haan | found true banta hai |

Outer loop dekhta hai ki `found` true hai aur rukta hai. Program 99 chhapta hai.

**Time complexity (samay) kya hai?** O(g · d), jahan `g` koshishon ki ginti hai aur `d` digits ki ginti. Yahan `g` zyada se zyada 1100 hai aur `d` zyada se zyada 7, isliye program zyada se zyada lagbhag 7700 chhote steps karta hai. **Space** O(1) hai.

**Dilchasp observations.**

- Palindromes ke beech ke gap barabar nahi hote. 99 ke baad agla 101 hai, sirf 2 door. 998899 ke baad agla 999999 hai, 1100 door.
- 121 jaise palindrome ke theek baad, agla aksar beech ka digit badalta hai: 131. 191 ke theek baad beech wala badh nahi sakta, isliye bahar ke digits badalte hain: 202.
- 0 ka jawab 1 hai, 9 ka 11, aur 99 ka 101. Har sirf-nines wala number 1, kuch zeros aur 1 par kood jaata hai.

**Aam galtiyan.**

- `n` se shuru karna, jo palindrome `n` ko hi lauta deta hai.
- Search ko 10^6 par rokna.
- Copy ki jagah khud `m` ko ulatna.
- Match ke baad bhi `m` ko 1 badhana, jisse jawab plus 1 chhapta hai.
- Har koshish ke liye `rev` ko 0 par reset karna bhoolna.

> **Note:** Search ko dono tarah ke shuru par test karo: ek input jo pehle se jawab hai (121) aur ek jo nahi hai (97). Search ke kai bugs inme se sirf ek par dikhte hain.

**Related problems.** `palindromes-in-range` yahi check range ke har number par lagata hai aur unhe ginta hai. `lucky-ticket-next` bhi aage ki taraf search hai: wo us pehle ticket par rukta hai jo ek digit test paas kare.

**Interview follow-up.** 15 digit wale `n` ke liye ek ek number aazmana bahut lamba chal sakta hai. Kya tum `n` ke pehle aadhe se jawab bana sakte ho, use mirror karke, aur mirror chhota pade to aadhe me 1 jodkar?

**`n + 1` se shuru karo, har koshish ki copy ulto, aur pehle match par `found` flag se ruko; jawab input ki seema se aage ho sakta hai.**
