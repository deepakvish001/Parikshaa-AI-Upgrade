## Samasya

**1 se `n` tak ke numbers ek line me print karo, recursive function `countUp(n)` se, bina kisi loop ke.**

```text
Input    Output
5        1 2 3 4 5
```

Pehla bachcha 1 bolta hai aur aakhri bachcha `5`. Hamare function ko theek yahi kram dena hai, numbers ke beech single space ke saath.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan asli sawaal "kya print karna hai" nahi, balki "kis kram me" hai, kyunki recursion me kram ulta ho jaana bahut aasan hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek number** `n` milta hai.
- Hum **1, 2, ..., `n` badhte kram me** print karte hain. Ye zaroori hai: sabse chhota number pehle aata hai.
- Sab kuch **ek line** me, single space ke saath, aur aakhir me koi space nahi.
- Hume **recursion** use karna hai: function `countUp` khud ko bulata hai, aur koi loop nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
void countUp(int n) {
    // base case: n == 0
    // recursive case: a call on n - 1, and adding n
}
```

Recursive case ki do lines ka kram abhi nahi pata. Wahi hume nikaalna hai.

### Input ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Nahi**. Kam se kam ek bachcha hai, to `n ≥ 1`.
- `n` kitna bada ho sakta hai? **5000.**
- Kya bada `n` recursion ko gehra banata hai? **Haan**. `countUp(5000)` `countUp(4999)` ka intezaar karta hai, wo `countUp(4998)` ka, aur aise hi. Sabse gehri jagah par 5001 frames, jo C++, Java, Python (badhi hui limit ke saath) aur JavaScript me surakshit hai.

> **Note:** Hamesha poochho "meri recursion kitni gehri ja sakti hai?" Gehraai matlab ek saath intezaar karte frames ki ginti. Java lagbhag 10^4 frames tak surakshit hai, C++ lagbhag 10^5 tak.

### Output ke baare me sawaal

- Ek line, numbers badhte kram me, single spaces.
- Output kabhi khaali nahi hota, kyunki `n ≥ 1`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1   ->  1
```

**Kyun ye example?** Ye sabse chhota input hai. `countUp(1)` ko `countUp(0)` bulana hai, jo kuch nahi bolta, aur phir 1 bolna hai. Ye jaanchta hai ki base case kuch nahi jodta.

```text
3   ->  1 2 3
```

**Kyun ye example?** Ye itna chhota hai ki har call dimaag me follow ho sake, aur kram zaroori hai: `1 2 3` sahi hai, `3 2 1` galat.

```text
10  ->  1 2 3 4 5 6 7 8 9 10
```

**Kyun ye example?** Das pehla do-digit number hai. Ye yaad dilata hai ki hum numbers print karte hain, akele characters nahi.

Haath se chalane ke liye hum `n = 3` lenge. Ye kram saaf dikhata hai aur isme sirf chaar calls hain.

Kuch observations:

- `countUp(n)` ko 1 se `n` tak **har** number bolna hai, aur `n` **aakhri** hai.
- To `countUp(n)` = (jo kuch `countUp(n - 1)` bolta hai) aur uske baad `n`.
- Har call me input 1 se chhota hota hai, isliye hum hamesha 0 tak pahunchte hain.

### Brute force

Sabse seedha idea ek loop hai:

```python
for k in range(1, n + 1):
    out.append(k)
```

Ye sahi hai, aur asli code me yahi behtar choice hai. Par samasya recursion maangti hai, aur loop ye nahi sikhata ki call stack hamare kaam ko kis kram me lagata hai. To chalo recursive tareeke se sochte hain.

### Optimal

Chalo **leap of faith** lagate hain. Maan lo `countUp(n - 1)` pehle se kaam karta hai: wo `1 2 ... n - 1` bolta hai. `countUp(n)` ke liye kya bacha? Sirf `n`. Aur `n` chhote numbers ke **baad** aana chahiye. To:

```python
def count_up(n):
    if n == 0:
        return
    count_up(n - 1)
    out.append(n)
```

**Base case** `n == 0` hai: 0 tak ginti me kuch nahi bolna, to turant return. **Recursive case** usi function ko chhote input `n - 1` par bulata hai, aur phir `n` jodta hai.

Chalo `n = 3` par haath se chalate hain, pehli call se shuru karke. Har dabba ek frame hai, apne `n` ke saath:

```text
going down                     coming back up
countUp(3) calls countUp(2)    countUp(3) adds 3   -> 1 2 3
  countUp(2) calls countUp(1)    countUp(2) adds 2 -> 1 2
    countUp(1) calls countUp(0)    countUp(1) adds 1 -> 1
      countUp(0): base case, returns
```

- `countUp(3)` abhi kuch nahi jodta. Wo `countUp(2)` bulata hai aur intezaar karta hai.
- `countUp(2)` `countUp(1)` ka intezaar karta hai, jo `countUp(0)` ka.
- `countUp(0)` base case hai. Wo turant return karta hai.
- Ab stack khulta hai. `countUp(1)` apni call ke **baad** se aage chalta hai aur 1 jodta hai. Phir `countUp(2)` 2 jodta hai, aur `countUp(3)` 3 jodta hai.

> **Note:** Recursive call se **pehle** ka code neeche jaate waqt chalta hai. Uske **baad** ka code wapas upar aate waqt chalta hai. Yahan jodna call ke baad hai, isliye sabse gehra frame, `n = 1`, pehle jodta hai.

Ek galat raasta jo dekhna chahiye: bahut log pehli baar jodne wali line call se pehle likhte hain.

```python
def count_up(n):
    if n == 0:
        return
    out.append(n)
    count_up(n - 1)
```

`n = 3` par ye pehle 3, phir 2, phir 1 jodta hai: `3 2 1` print hota hai. **Seekh: recursion me kisi line ki jagah call ke hisaab se kram tay karti hai. Call se pehle matlab upar se neeche, call ke baad matlab neeche se upar.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har call base case ki taraf badhti hai? Haan, har baar `n - 1`, aur `n ≥ 1`.
- Kya base case kuch nahi jodta? Haan, warna ek 0 aa jaata.
- Kya jodna call ke **baad** hai? Haan.
- Kya single space se jodkar aakhir me newline dete hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam kram ke baare me sochne me tha.

## Jaancho aur seekho

Chalo pehle sample, `n = 5`, par code chalte dekhte hain: calls neeche jaati hain, base case return karta hai, aur har frame wapas aate waqt apna number jodta hai.

[[visual:count-up-dry-run]]

### Time complexity kya hai?

Kul `n + 1` calls hain, aur har ek `O(1)` kaam karti hai, to time complexity `O(n)` hai.

### Space complexity kya hai?

Call stack ek saath `n + 1` frames tak rakhta hai, to ye `O(n)` hai. Output list bhi `O(n)` hai. Loop ko sirf `O(1)` extra jagah chahiye hoti; ye recursion ki keemat hai.

### Dilchasp observations

- Ek line ko recursive call ke paar le jaane se output ulat jaata hai. Kisi bhi recursion me sabse pehle kram jaancho.
- Base case "kuch mat karo" wala case hai. Har base case value nahi lautata; yahan wo bas ruk jaata hai.
- Har frame apna `n` yaad rakhta hai. Jab `countUp(2)` aage chalta hai, uska `n` ab bhi 2 hai, chahe gehri calls me `n = 1` aur `n = 0` the.

### Aam galtiyan

- Call se pehle `n` jodna, jo `n` se 1 tak print karta hai.
- Aisa base case jo apna number jode, jo shuru me ek faltu 0 print karta hai.
- Base case poora bhool jaana: calls -1, -2, ... tak jaati hain jab tak stack overflow na ho.
- Har number ke baad space print karna, jisse aakhir me faltu space bach jaati hai.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, 2 aur 3 jaise chhote values, ek se do digit par badlav (9, 10, 11), aur `n = 5000`, sabse lambi line aur sabse gehri recursion.

### Interview follow-ups

- "Ab `n` se 1 tak print karo." Jodne wali line ko call se pehle le aao.
- "1 se `n` tak sirf even numbers print karo." Wahi recursion rakho aur `n` tabhi jodo jab wo even ho.

**Reflection naye idea ko purane se jodta hai: 1 se `n` tak ka loop aur `countUp(n)` ek hi kaam karte hain, par recursion me kram counter se nahi, call stack se aata hai.**
