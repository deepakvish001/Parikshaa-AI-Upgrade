## Samasya

**Ek tower me zameen ke bahut upar tak floors hain aur bahut neeche tak basements, aur basements negative numbers hain. Ek lift sirf even floors par rukti hai, doosri sirf odd floors par. Har floor ke liye `EVEN` ya `ODD` print karo, aur iske liye function `isEven(n)` ka use karo jo bool lautata hai.**

```text
Input   Output
4       ODD
7       ODD
-3      EVEN
0       EVEN
12
```

Floor `7` odd hai. Floor `-3` teesra basement hai, aur wo bhi odd hai. Ground floor `0` even hai, aur floor `12` bhi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek sawaal, "kya number negative ho sakta hai?", tay karta hai ki tumhara code sahi hai ya galat.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **floors** milte hain, har line me ek.
- Har floor **ek integer** hai. Wo **negative, zero ya positive** ho sakta hai.
- Har floor ke liye hum **ek shabd print karte hain**: `EVEN` ya `ODD`, capital letters me.
- Samasya ek function `isEven(n)` maangti hai jo **bool lautata hai**. Wo kuch print nahi karta. `main` jawab wapas leta hai aur tay karta hai ki kaunsa shabd print karna hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool isEven(long long n) {
    // return true if n is even, false if n is odd
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek number) aur bahar kya aata hai (`true` ya `false`). Jo function haan/nahi wale sawaal ka jawab de aur bool lautaye, use **predicate** kehte hain. Uska naam aksar `is` se shuru hota hai.

### Floors ke baare me sawaal

- Kya floor negative ho sakta hai? **Haan**. Har basement negative hai.
- Kya floor zero ho sakta hai? **Haan**. Wo ground floor hai.
- Floor kitna bada ho sakta hai? **-10^9 se 10^9 tak.** Ye 32-bit `int` me aa jaata hai. Phir bhi hum `long long` (C++) aur `long` (Java) lete hain, taaki aadat surakshit rahe.
- Kitne floors? **5·10^4 tak.** Har ek alag line me.

> **Note:** "Kya negative ho sakta hai?" chhota sawaal lagta hai. Yahan ye code badal deta hai. C++, Java, C aur JavaScript me `-3 % 2` ka jawab `-1` hai, `1` nahi. Python `1` deta hai. Isliye ek hi idea Python me pass aur C++ me fail ho sakta hai.

### Output ke baare me sawaal

- Har line me ek shabd, floors ke usi kram me.
- Kya hamesha jawab hota hai? **Haan**. Har integer ya to even hai ya odd, kabhi dono nahi aur kabhi koi bhi nahi, aisa nahi. Isme `0` bhi shaamil hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
12   ->  EVEN
```

**Kyun ye example?** Ye sabse aasan case hai: ek positive number jo do barabar hisson, `6` aur `6`, me bant jaata hai.

```text
0    ->  EVEN
```

**Kyun ye example?** Zero par bahut log galti karte hain. Kuch sochte hain ki zero "na even na odd" hai. Par `0 = 2 × 0`, aur kuch bachta nahi, isliye zero even hai.

```text
-3   ->  ODD
```

**Kyun ye example?** Yahi jaal hai. `-3 = 2 × (-2) + 1`, to ye odd hai. Par C++ me remainder `-3 % 2` ka jawab `-1` aata hai, aur jo code `1` dhoondhta hai wo ise chook jaata hai.

Haath se chalane ke liye hum pehla sample lenge: `7`, `-3`, `0`, `12`. Isme odd positive floor, negative odd floor, zero aur even floor sab hain, to har tarah ka case aa jaata hai.

Kuch observations:

- **Even ka matlab: 2 se bhaag do, aur kuch nahi bachta.** To hume sirf 2 se remainder chahiye, poora bhaag nahi.
- Minus sign se even/odd nahi badalta. `n` aur `-n` dono even hote hain ya dono odd.
- Remainder `0` positive aur negative dono numbers ke liye ek jaisa dikhta hai. Odd number ka remainder sign aur language ke hisaab se `1` ya `-1` ho sakta hai.

### Brute force

Sabse seedha idea wo niyam hai jo school me seekha: **aakhri digit dekho**. Agar wo `0`, `2`, `4`, `6` ya `8` hai, to number even hai. Aakhri digit nikaalne ke liye pehle minus sign hatao aur `% 10` lo.

```python
def is_even(n):
    last = abs(n) % 10
    return last == 0 or last == 2 or last == 4 or last == 6 or last == 8
```

Ye sahi hai, aur tez bhi. Par jis sawaal ke liye ek check kaafi hai, uske liye ye paanch check karta hai. Ek aur seedha idea, "2 ghataate raho jab tak 0 ya 1 na bache", bhi sahi hai, par floor `10^9` ke liye ye loop aadha arab baar chalega. Bahut dheema.

### Optimal

Chalo definition ka hi use karte hain. Number tab even hai jab 2 se uska remainder `0` ho:

```python
def is_even(n):
    return n % 2 == 0
```

Tulna `n % 2 == 0` khud hi `true` ya `false` hai, isliye hum use seedha lauta dete hain. Koi `if` nahi chahiye.

Chalo pehle sample par haath se chalate hain, floor index 0 se shuru karke:

- `is_even(7)`: `7 % 2 = 1`, jo `0` nahi hai. `False` lautao. `ODD` print karo.
- `is_even(-3)`: Python me `-3 % 2 = 1`; C++ me `-1`. Dono tarah ye `0` nahi hai. `False` lautao. `ODD` print karo.
- `is_even(0)`: `0 % 2 = 0`. `True` lautao. `EVEN` print karo.
- `is_even(12)`: `12 % 2 = 0`. `True` lautao. `EVEN` print karo.

Output hai `ODD`, `ODD`, `EVEN`, `EVEN`, bilkul expected jaisa.

> **Note:** `isEven` bool lautata hai aur kabhi print nahi karta. `main` `true` ko `EVEN` me badalta hai. Is bantwaare ki wajah se wahi `isEven` baad me sau doosre programs me kaam aa sakta hai jinhe shabd nahi, haan/nahi jawab chahiye.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar likhte hain "agar `n % 2 == 1` hai to odd, warna even". Ye `7` par chalta hai. `-3` par C++ ka remainder `-1` hai, check `-1 == 1` false hota hai, aur code odd floor ke liye `EVEN` print kar deta hai. `n % 2 != 1` ke saath bhi yahi hota hai. **Seekh: jab remainder jaancho, to use `0` se milao. Zero hi ek aisa remainder hai jo sign par nahi tikta.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `isEven` **har raaste** par value lautata hai? Haan: ek line, ek `return`.
- Kya hum `0` se milaate hain, `1` se nahi? Haan.
- Kya `main` theek `EVEN` ya `ODD` print karta hai, capital letters me? Haan.
- Kya saare `t` floors padhe? Loop `t` baar chalta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `isEven` ki har call, kya wapas aaya, aur kya print hua.

[[visual:even-odd-dry-run]]

### Time complexity kya hai?

Har call me ek `%` aur ek tulna hoti hai, to `isEven` `O(1)` hai. `t` floors ke saath kul time complexity `O(t)` hai.

### Space complexity kya hai?

Logic ke liye `O(1)` extra. Hum output ka text rakhte hain, jo `O(t)` characters hai.

### Dilchasp observations

- Function sirf number nahi, **bool** bhi lauta sakta hai. Phir bulaane wala use `if` ya `? :` me use karta hai.
- Remainder ko `0` se milaana har sign ke liye surakshit hai. `1` se milaana nahi.
- Negative numbers par Python aur C++ alag remainder dete hain. Ek language me pass hona doosri ke liye saboot nahi hai.

### Aam galtiyan

- Odd ke liye `n % 2 == 1` likhna. Ye C++, Java, C aur JavaScript me negative odd floors par fail hota hai.
- `0` ko "even nahi" maanna. Zero even hai.
- `isEven` ke andar bhi print karna aur `main` me bhi, jisse har shabd do baar aata hai.
- `Even` ya `even` print karna. Judge ko theek `EVEN` chahiye.

### Edge cases jo hamare tests jaanchte hain

Negative odd floors (bahut saare), ground floor `0`, floors `1` aur `-1`, har floor ke saath uska negative, sabse bada aur sabse chhota allowed floor, aur 50,000 floors wala lamba input.

### Interview follow-ups

- "Kya `%` ke bina even/odd jaanch sakte ho?" Haan: `n & 1` aakhri bit dekhta hai. Even numbers ke liye ye `0` hota hai, two's complement me negative numbers ke liye bhi.
- "`isDivisible(n, k)` likho." Ye `n % k == 0` lautata hai, aur wahi niyam lagta hai: `0` se milao.

**Reflection naye idea ko purane se jodta hai: jo `%` tumne digits aur ghadi ke liye seekha, wo bool lautane wale function ke andar haan/nahi ka sawaal ban jaata hai.**
