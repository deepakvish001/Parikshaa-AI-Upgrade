## Samasya

**`t` dinon me se har din ke liye hume samay ke kram me temperature readings milti hain. Hume 0 se neeche wali pehli reading ki 1-based position lautani hai, ya `0` agar aisi koi nahi hai, function `firstNegative(a)` ke saath.**

```text
Input              Output
3                  4
5                  0
4 0 7 -2 -9        1
3
3 0 8
2
-5 1
```

Din 1 par zero se neeche pehli reading position `4` par `-2` hai; usse pehle wala `0` nahi ginta. Din 2 kabhi zero se neeche nahi jaata, isliye hum `0` print karte hain. Din 3 zero se neeche shuru hota hai, isliye hum `1` print karte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya zero negative hai?" bachkana lagta hai, par yahan yahi poora test tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **din** milte hain. Har din apne array ke saath ek alag chhoti samasya hai.
- Hume wo **pehli** reading chahiye jo **0 se neeche** hai, samay me sabse pehli.
- Jawab ek **1 se gini position** hai.
- Agar koi reading 0 se neeche nahi hai, to jawab **`0`** hai. Kyunki positions 1 se shuru hoti hain, `0` kabhi asli position nahi ho sakta.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int firstNegative(const vector<int>& a) {
    // walk from the first reading
    // stop at the first one below 0 and return its position
    // no such reading: return 0
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek din ki readings), bahar kya aata hai (ek number), aur harness hume har din ek baar bulata hai.

### Readings ke baare me sawaal

- Kya `0` negative hai? **Nahi**. Sirf 0 se neeche wali readings ginti hain.
- Kya ek din me kai negative readings ho sakti hain? **Haan**. Hume pehli chahiye.
- Kya kisi din koi negative reading na ho? **Haan**. Tab hum `0` lautate hain.
- Readings kitni badi hain? **-10^4 se 10^4 tak.** `int` kaafi se zyada hai.

### Size ke baare me sawaal

- Kitne din? **10^4 tak.**
- Kul kitni readings? **Zyada se zyada 10^5**, saare dinon ko milakar. To har din ek walk tez hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4 0 7 -2 -9    ->  4
```

**Kyun ye example?** Isme pehli negative reading se pehle ek `0` hai, aur uske baad ek doosri negative reading. Ye "zero negative hai" aur "aakhri tak chalte raho" dono ko pakadta hai.

```text
0 0 0          ->  0
```

**Kyun ye example?** Sirf zeros. Kuch bhi 0 se neeche nahi hai, isliye jawab `0` hai. `<=` wala test `1` jawab dega.

```text
-1 -2 -3       ->  1
```

**Kyun ye example?** Bilkul pehli reading negative hai. Jawab position `1` hai; box number lautane par `0` print hoga, jiska matlab hai "koi nahi". Ye aisa galat jawab hai jo asli jaisa dikhta hai.

Haath se chalane ke liye hum pehla sample lenge.

Kuch observations:

- Ye lesson wala **linear search** hai, par test `a[i] == x` ki jagah `a[i] < 0` hai.
- Pehla match hi jawab hai, isliye hum us par **ruk** jaate hain.
- "Nahi mila" wali value loop ke **baad** aati hai.

### Brute force

Sabse seedha idea: saari negative readings ki positions jama karo, aur sabse chhoti print karo, ya `0` agar koi nahi hai.

```python
places = [k + 1 for k in range(n) if a[k] < 0]
print(min(places) if places else 0)
```

Ye sahi hai. Par ye poora din chalta hai chahe pehli reading hi negative ho, aur aisi positions store karta hai jo kabhi kaam nahi aati.

### Optimal

Box `0` se chalo. Jaise hi `a[i] < 0` ho, `i + 1` return karo. Agar loop khatam ho jaaye, to kuch bhi 0 se neeche nahi tha, isliye `0` return karo.

```python
def first_negative(a):
    for i in range(len(a)):
        if a[i] < 0:
            return i + 1
    return 0
```

Chalo ise pehle sample ke teeno dinon par haath se chalate hain, index 0 se shuru karke.

Din 1, `4 0 7 -2 -9`:

- `i = 0`: `4`, 0 se neeche nahi.
- `i = 1`: `0`, 0 se neeche nahi. Zero negative nahi hai.
- `i = 2`: `7`, 0 se neeche nahi.
- `i = 3`: `-2`, 0 se neeche. `3 + 1 = 4` return karo. Hum `-9` ko kabhi nahi dekhte.

Din 2, `3 0 8`: teeno jaanche jaate hain, koi 0 se neeche nahi, isliye hum `0` return karte hain.

Din 3, `-5 1`: `i = 0` par `-5` hai, 0 se neeche. `1` return karo.

Jawab `4`, `0` aur `1` hain, yaani expected output.

Ek galat raasta jo dekhna chahiye: bahut log test `a[i] <= 0` likhte hain, ye soch kar ki "zero ya kam matlab thanda". Din 1 par ye `i = 1` par ruk kar `2` print karta hai, aur din 2 par `0` ki jagah `2` print karta hai. Doosri galti hai `answer = i + 1` likh kar chalte rehna: din 1 par ye `-9` par khatam hota hai aur `5` print karta hai. **Seekh: test ko shabd-shabd padho ("0 se neeche" matlab `< 0`), aur jab problem pehla maange to pehle match par ruko.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya test `< 0` hai, `<= 0` nahi? Haan.
- Kya hum loop ke andar, pehle match par return karte hain? Haan.
- Kya hum `i + 1` return karte hain, `i` nahi? Haan.
- Kya `return 0` loop ke baad hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: walk jo bhi reading jaanchta hai, aur har din kahan rukta hai.

[[visual:first-negative-dry-run]]

### Time complexity kya hai?

Har din ek walk hai jo zyada se zyada `n` readings jaanchta hai, to time complexity har din `O(n)` hai. Saare dinon par ye `O(kul readings)` hai, zyada se zyada `10^5` checks.

### Space complexity kya hai?

Function ke andar `O(1)` extra: bas index. Harness ek baar me ek din ki readings rakhta hai.

### Dilchasp observations

- Jaldi rukna sirf tez nahi hai, yahi jawab ko **pehla** banata hai.
- Yahan `0` "koi nahi" ka kaam isliye kar paata hai kyunki positions 1 se shuru hoti hain. 0-based jawab me hume `-1` chahiye hota.
- Yahi function ka dhaancha "pehla even", "100 se upar pehla" ya "`x` ke barabar pehla" ka jawab deta hai: sirf test badalta hai.

### Aam galtiyan

- `<= 0` jaanchna, jo theek 0 wali reading ko negative maan leta hai.
- Na rukna, jo aakhri negative reading deta hai.
- `i + 1` ki jagah `i` return karna, jo pehli reading negative hone par `0` ("koi nahi") print karta hai.

### Edge cases jo hamare tests jaanchte hain

Akeli negative reading, akela `0`, pehli negative reading se pehle zeros, kai negative readings, bilkul ant me negative reading, sirf zeros wale din, `10^4` chhote din, aur `10^5` readings ka ek din.

### Interview follow-ups

- "Aakhri negative reading ki position bhi lautao." Peeche se chalo, ya chalte raho aur sabse nayi position yaad rakho, jaise last-time-seen me.
- "Pehli baar freeze kitni der chala?" Pehli negative reading dhoondho, phir jab tak readings 0 se neeche rahein tab tak chalte raho aur unhe gino.

**Reflection: yahan test hi poori samasya hai, isliye loop likhne se pehle statement ke shabdon ko theek comparison me badlo.**
