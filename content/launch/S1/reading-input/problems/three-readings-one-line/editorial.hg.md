## Samasya

**Sonpur gaon ki paani ki tanki ka ek sensor din me 3 readings bhejta hai: subah, dopahar aur shaam. Har reading apni alag line par hoti hai. Teeno 3 padho aur unhe ek hi line par chhapo, beech me ek space ke saath.**

```text
Input:  4200
        3900
        5100
Output: 4200 3900 5100
```

Is baar starter khaali hai. Reads aapko khud likhne hain. Is sawaal ka poora point yahi hai.

## Samasya samjho

Statement ke Input section se shuru karo, kyunki is chapter me wahi batata hai ki kaunsa code likhna hai.

**Input.** 3 line. Har line me ek poora number.

- Har value kya hai? Litre me ek reading: pehle `morning`, phir `noon`, phir `evening`.
- Reading kitni chhoti ho sakti hai? **0.** Khaali tanki bhi ek asli reading hai.
- Kitni badi ho sakti hai? **10^6**, yaani 1000000.

**Output.** Ek line: 3 readings usi order me, beech me ek-ek space.

**Process.** Kuch nahi. 3 number padho, 3 number chhapo. Badalta sirf layout hai: number 3 line par aate hain aur 1 line par jaate hain.

Format ko ek chhoti table se reads me badlo. Har value ki ek row, statement ke order me:

| Value | Type (from constraints) | C++ | Java |
|---|---|---|---|
| morning | 0 to 10^6, fits in `int` | `cin >> morning;` | `in.nextInt()` |
| noon | 0 to 10^6, fits in `int` | `cin >> noon;` | `in.nextInt()` |
| evening | 0 to 10^6, fits in `int` | `cin >> evening;` | `in.nextInt()` |

> **Note:** Sabse bada `int` 2147483647 hai. Sabse badi reading 1000000 hai, usse bahut neeche. Isliye yahan `int` kaafi hai. Type chunne se pehle ye check hamesha karo.

Solution ki shakal ye hai:

```text
READ morning, noon, evening     (3 numbers, in this order)
PRINT morning, " ", noon, " ", evening
```

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** 3 line par `4200`, `3900`, `5100` → `4200 3900 5100`

Kyun ye example? Ye pehla sample hai aur ek aam din. Ye main idea dikhata hai: 3 line andar, 1 line bahar.

**Udaharan 2:** `0`, `1000000`, `250` → `0 1000000 250`

Kyun ye example? Ye doosra sample hai. Isme sabse chhoti aur sabse badi reading hai. 0 bhi chhapna hai; wo "kuch nahi" nahi hai.

**Udaharan 3:** `7`, `7`, `7` → `7 7 7`

Kyun ye example? Teeno 3 values same hain. Jo program order gadbad kar de, wo bhi ye test pass kar lega. Isliye same-value tests kamzor hote hain, aur alag values wale tests bhi chahiye.

**Udaharan 4:** `1000000`, `0`, `1` → `1000000 0 1`

Kyun ye example? Values pehle girti hain, phir badhti hain. Galat order me padhoge to output badal jaayega. Aisa test order ke bugs pakadta hai.

Dry run me hum Udaharan 1 follow karenge, kyunki ye pehla sample hai.

**Observations.**

- Number ka read uske aage ke spaces **aur** newlines skip karta hai. Isliye `cin >> a >> b >> c` ek line par `4200 3900 5100` bhi padhta hai aur 3 line par 3 number bhi. Line breaks se fark nahi padta. Sirf order se padta hai.
- Output wahi input hai, usi order me. Isliye reads statement ke order me hone chahiye, aur prints bhi.
- Yahan padhne ko koi text line nahi, sirf numbers hain. Isliye lesson wala getline trap yahan laagu nahi hota. Wo aapko `number-then-line` me milega.

### Brute force

Sabse seedha tareeka input ke layout ke peeche chalta hai. Ye line 1 ko text ki tarah padhta hai, phir line 2, phir line 3. Har ek se newline kaat-ta hai, aur phir 3 tukdon ko spaces se jodta hai.

```text
first ← line 1, newline removed
second ← line 2, newline removed
third ← line 3, newline removed
PRINT first + " " + second + " " + third
```

Ye chalta hai, par ye kabhi number banata hi nahi. Agar agla sawaal din ka total paani poochta, to text ko number me badalna hi padta. Ye exact layout par bhi tika hai: har line par ek value, koi extra space nahi.

### Optimal

Normal number read se 3 number padho aur chhapo:

```text
morning ← read int
noon ← read int
evening ← read int
PRINT morning, " ", noon, " ", evening
```

**Ek galat mod.** Python me kai learners likhte hain `morning, noon, evening = map(int, input().split())`. Ye line kehti hai: "teeno 3 number pehli line par hain". Par `input()` sirf pehli line padhta hai, `4200`. Split se 1 value milti hai, unpacking ko 3 chahiye, aur Python `ValueError` ke saath ruk jaata hai. Judge kehta hai Runtime Error. **Sabak: line read ek hi line padhta hai. Dekho values kitni lines me faili hain.**

**Ek aur galat mod.** JavaScript me learner poora input padhta hai aur `split(" ")` likhta hai. Par values newlines se alag hain, spaces se nahi. Isliye text ek hi tukda reh jaata hai, aur us tukde ka `Number` `NaN` hota hai. Program `NaN undefined undefined` chhaapta hai: Wrong Answer. Fix hai `split(/\s+/)`, jo kisi bhi space ya newline par todta hai.

> **Note:** C++ `cin >>`, Java `nextInt()` aur C `scanf("%d")` teeno apne aap newlines skip karte hain. Isi liye C++ aur Java code ko lines ki parwah hi nahi.

## Code likho

Submit karne se pehle ye check karo:

- Kya main bilkul 3 number padh raha hoon, order morning, noon, evening me?
- Kya har ek `int` hai (10^6 ke liye kaafi)?
- Kya main teeno 3 ko **ek** line par chhaap raha hoon, beech me bilkul ek space ke saath?
- Kya maine "Enter readings" jaisa koi message nahi chhapa? Judge use jawab ka hissa samjhega.
- Python me, kya maine poora input padha, sirf pehli line nahi?

[[code-tabs]]

> **Note:** C++ me aap `cin >> morning >> noon >> evening;` ek line me bhi likh sakte ho. Ye wahi 3 number usi order me padhta hai. Code tabs 3 alag reads use karte hain taaki har read dry run me dikhe.

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:readings-dry-run]]

| Step | morning | noon | evening | printed |
|---|---|---|---|---|
| read-morning | 4200 | – | – | – |
| read-noon | 4200 | 3900 | – | – |
| read-evening | 4200 | 3900 | 5100 | – |
| print | 4200 | 3900 | 5100 | `4200 3900 5100` |

Input me padhne wali ungli ko dekho. Pehle read ke baad wo `4200` ke theek baad khadi hai, ek newline se pehle. Doosra read us newline ko skip karke `3900` leta hai. Ungli sirf aage badhti hai, isliye reads input ke order me hi aate hain.

**Time complexity (samay) kya hai?** O(1). Hum 3 number padhte hain aur 3 number chhaapte hain, unki value kuch bhi ho.

**Space complexity kya hai?** O(1): 3 `int` dabbe.

**Dilchasp observations.**

- Wahi C++ code ek line par `4200 3900 5100` ke liye bhi chalta hai aur 3 line ke liye bhi. Reader lines nahi dekhta, sirf tukde dekhta hai.
- Python ka `input()` aur JavaScript ka `split(" ")` lines aur spaces dekhte hain. Line wale bugs wahin se aate hain.
- 3 barabar values wala test order bug nahi pakad sakta. Acche tests alag values use karte hain.

**Aam galtiyan.**

- Python me sirf pehli line padhna.
- JavaScript me kisi bhi whitespace ki jagah `" "` par split karna.
- Har value ko alag line par chhapna, jo maange gaye layout ki jagah input ka layout copy karta hai.
- Values ke beech do spaces, ya comma, chhapna.

**Related problems.** Aage `name-and-age-line` ek line se ek word aur ek number padhta hai. Uske baad `values-across-lines` ek line ki values aur nayi lines ki values ko milata hai.

**Interview follow-up.** Agar teeno 3 readings ek hi line par hoti, jaise `4200 3900 5100`? C++, Java aur C code bina badlav chalega. Python code bhi chalega, kyunki wo `sys.stdin.read().split()` use karta hai. Sirf line-based read ko badalna padta.

> **Note:** Numbers aur words ke liye lines me nahi, tukdon me socho. Values gino aur unhe order me padho.

**Har value statement ke order me padho; numbers ke liye line breaks se fark nahi padta.**
