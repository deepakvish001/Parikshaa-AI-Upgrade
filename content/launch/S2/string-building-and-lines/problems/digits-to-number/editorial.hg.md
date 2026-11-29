## Samasya

**Har coupon 1 se 18 digits ki ek string hai, shayad aage zeros ke saath. Wo number print karo jo ye dikhata hai (bina leading zeros) aur us number ka 2 guna. Function `cleanAndDouble(s)` likho jo ye line lautaye.**

```text
Input          Output
3              250 500
000250         0 0
0000           98765432101 197530864202
98765432101
```

`000250` ka matlab `250` hai, aur `250 * 2 = 500`. `0000` matlab `0`. Aakhri coupon itna bada hai ki 32-bit `int` me nahi aata.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Digit strings me do bade sawaal hain: "kitne digits?" aur "kya aage zeros ho sakte hain?". Yahan dono ke jawab code badal dete hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` coupons milte hain, har ek **digits ki string**.
- Hum **number**, ek space, aur **number ka 2 guna** print karte hain.
- Output me **koi leading zero nahi**. Par sirf zeros wala coupon `0` print kare, khaali string nahi.
- **18 digits** tak, to number `10^18` ke kareeb ho sakta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string cleanAndDouble(const string& s) {
    // text -> number, then number -> text, twice
}
```

Text andar jaata hai, text bahar aata hai. Beech me ek asli number chahiye, taaki use guna kar sakein.

### Input ke baare me sawaal

- Kya coupon me leading zeros ho sakte hain? **Haan**, jaise `000250`.
- Kya wo sirf zeros ho sakta hai? **Haan**, jaise `0000`. Uska matlab `0` hai.
- Kitna lamba? **1 se 18 digits.**
- Kya andar minus sign ya space hai? **Nahi**. Sirf digits.

> **Note:** 18 digits matlab `999999999999999999` tak ki values, aur double `2 * 10^18` ke kareeb. 32-bit `int` `2147483647` par ruk jaata hai. 64-bit `long long` / `long` lagbhag `9.2 * 10^18` tak jaata hai, to number aur uska double dono aa jaate hain.

### Output ke baare me sawaal

- Har coupon ke liye ek line: number, ek space, double.
- Double me bhi kabhi leading zeros nahi hote.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
000250  ->  250 500
```

**Kyun ye example?** Ye normal case hai: aage kuch zeros, aur chhota number. Zeros hatne chahiye.

```text
0000    ->  0 0
```

**Kyun ye example?** Sirf zeros. Agar "saare leading zeros hata do", to kuch nahi bachta. Jawab phir bhi `0` hona chahiye.

```text
98765432101  ->  98765432101 197530864202
```

**Kyun ye example?** Isme 11 digits hain, to ye `2147483647` se bada hai. Jo code `int` me padhta hai wo yahan toot jaata hai.

Kuch observations:

- **Text ko number banane se leading zeros muft me hat jaate hain.** `stoll("000250")` `250` hai. `stoll("0000")` `0` hai.
- Number ko `to_string` / `String.valueOf` se wapas text banane par kabhi leading zeros nahi likhe jaate, aur `0` ban jaata hai `"0"`.
- To poora kaam hai: **text se 64-bit number, guna, number se text**.

### Brute force

Hum sirf text par kaam kar sakte hain. Aage ke zeros chhodo, par kam se kam ek digit rakho. Phir school wale jod se number double karo: daayein se chalo, `2 * digit + carry`, aakhri digit likho, baaki carry karo.

Ye kisi bhi lambai ke liye chalta hai, 100 digits ke liye bhi. Par lamba hai, aur "kam se kam ek digit rakho" wala niyam aur aakhri carry dono me galti aasan hai. 18 digits ke liye iski zaroorat nahi, kyunki 64-bit number value ko rakh leta hai.

### Optimal

Converters ko kaam karne do:

```python
def clean_and_double(s):
    value = int(s)
    doubled = value * 2
    return str(value) + " " + str(doubled)
```

C++ me ye `long long value = stoll(s);` aur `to_string(value)` hai. Java me `long value = Long.parseLong(s);` aur `String.valueOf(value)`.

Chalo pehle sample par haath se chalate hain, coupon 0 se shuru karke:

- `s = "000250"`: `value = 250`, `doubled = 500`, jawab `"250 500"`.
- `s = "0000"`: `value = 0`, `doubled = 0`, jawab `"0 0"`.
- `s = "98765432101"`: `value = 98765432101`, `doubled = 197530864202`, jawab `"98765432101 197530864202"`.

> **Note:** 64-bit converter lo, 32-bit wala nahi. C++ me `stoi` `2147483647` se bade numbers par error throw karta hai, aur Java ka `Integer.parseInt` `NumberFormatException` throw karta hai. Program ruk jaata hai aur judge runtime error dikhata hai.

Ek galat raasta jo dekhna chahiye: learner `while (s[i] == '0') i++;` se zeros haath se hatata hai aur `s.substr(i)` print karta hai. `000250` ke liye chalta hai, par `0000` khaali string ban jaata hai aur line space se shuru hoti hai. **Seekh: jab text ko haath se saaf karo, to wo case jaancho jisme sab kuch saaf ho jaaye. Ya number converter ko ye karne do, kyunki use pehle se pata hai ki `0000` `0` hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `stoll` / `Long.parseLong` liya, `int` wale nahi? Haan.
- Kya double bhi 64-bit hai? Haan, `long long` par `value * 2` 64-bit hi rehta hai.
- Kya `0000` `0 0` print karta hai? Haan.
- Kya dono numbers ke beech theek ek space hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sahi converter aur sahi size chunne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: text number ki tarah padha gaya, double, aur print hui line.

[[visual:digits-to-number-dry-run]]

### Time complexity kya hai?

Har coupon me zyada se zyada 18 digits hain, to use badalna kuch hi kadam hai. Time complexity `O(t)` hai, ya `O(total digits)` agar har digit gino.

### Space complexity kya hai?

Har coupon ke liye `O(1)` extra, aur print se pehle jama kiya output.

### Dilchasp observations

- Text se number aur wapas, digits ko **normalise** karne ka tez tareeka hai: leading zeros gayab ho jaate hain aur `0000` ban jaata hai `0`.
- Number ka size type tay karta hai. 9 digits `int` me aate hain; 18 digits ko 64 bits chahiye.
- JavaScript me normal `Number` sirf lagbhag 15 se 16 sahi digits rakhta hai, isliye JavaScript solution `BigInt` leta hai.

### Aam galtiyan

- `stoi` ya `Integer.parseInt` se padhna: lambe coupons par crash.
- Input text ko jaisa hai waisa print karna, leading zeros ke saath.
- Har zero haath se hatana aur `0000` ke liye kuch print na karna.
- Value 64 bits me padhne ke baad bhi double ko `int` me rakhna.

### Edge cases jo hamare tests jaanchte hain

Akela `0`, har lambai ke sirf zeros, 18 nines, aage 17 zeros wale coupons, `2147483647` se thode bade numbers, aur 20000 coupons.

### Interview follow-ups

- "Agar coupon me 40 digits ho sakte hon to?" Tab C++ ya Java ka koi built-in integer nahi aata; brute force wala school jod lo.
- "Number commas ke saath print karo, jaise `98,765,432,101`." Use text banao aur daayein se har teen digits par comma lagao.

**Reflection naye idea ko purane se jodta hai: converter `value = value * 10 + digit` ka ek loop hai jo kisi ne pehle se likhkar tumhare liye test kar diya hai.**
