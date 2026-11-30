## Samasya

**Har number `n` ke liye uske digits ulte kram me text ki tarah print karo, har zero rakhte hue, recursive function `writeReversed(n)` se.**

```text
Input    Output
2        0021
1200     7
7
```

1200 ko daayein se padho to 0, 0, 2, 1. Jo do zero aakhir me the wo ab aage hain, aur hum unhe rakhte hain: `0021`, `21` nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Number print karna hai ya digits ka text?" yahan key sawaal hai, kyunki 1200 ke liye dono alag jawab dete hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **numbers** milte hain, har line me ek.
- Har ek ke liye hum uske **digits ulte kram me** print karte hain.
- Output **text** hai: aage ke zero **rakhe jaate hain**. Ye zaroori hai.
- Hume **recursion** use karna hai: pehle aakhri digit likho, phir baaki ek chhoti call ko do.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
void writeReversed(long long n) {
    // base case: one digit left
    // recursive case: write the last digit, then the rest
}
```

Function kuch nahi lautata. Wo digits ek text buffer me likhta hai, aur `main` buffer print karta hai.

### Input ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Nahi**, `n ≥ 1`.
- Kya `n` zeros par khatam ho sakta hai? **Haan**, aur wo zero output me aage aane chahiye.
- `n` kitna bada ho sakta hai? **10^18**: 64-bit, aur JavaScript me `BigInt`.
- Recursion kitni gehri hai? Har digit ki ek call, to **zyada se zyada 19**.

### Output ke baare me sawaal

- Har number ki ek line.
- Line **0 se shuru** ho sakti hai. Usme theek utne characters hain jitne `n` me digits.

> **Note:** "Text ki tarah print karo" jawab ke data type ka ishaara hai. `0021` jaisa koi number nahi hota; sirf text `"0021"` hota hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
7     ->  7
```

**Kyun ye example?** Ye ek akela digit hai, base case. Iska ulta wahi hai.

```text
2026  ->  6202
```

**Kyun ye example?** Ye ek normal number hai jiske andar 0 hai. Ye digits ka kram jaanchta hai.

```text
1200  ->  0021
```

**Kyun ye example?** Ye zeros par khatam hota hai. Ye jawab ko number ki tarah banane wali galti pakadta hai, jo `21` print karti hai.

Haath se chalane ke liye hum 1200 lenge.

Kuch observations:

- Sabse pehla character jo hum print karte hain wo `n` ka **aakhri** digit hai, yaani `n % 10`.
- Uske baad hume **baaki**, yaani `n / 10`, ka ulta print karna hai.
- To kram hai: `n % 10` likho, **phir** `n / 10` sambhaalo.

### Brute force

Sabse jaldi tareeka number ke text ko ulta karna hai:

```python
answer = str(n)[::-1]
```

Ye sahi hai, aur zero bhi rakhta hai, kyunki ye text par kaam karta hai. Par ye string ki trick hai, digit wala idea nahi. Hume `% 10` aur `/ 10` se digits chheelne ka abhyaas karna hai, wahi chaalein jo digit-count wali samasya me thi.

### Optimal

Chalo **leap of faith** lagate hain. Maan lo `writeReversed(n / 10)` pehle se baaki ka ulta likhta hai. To `writeReversed(n)` aakhri digit likhta hai, aur baaki call ko karne deta hai:

```python
def write_reversed(n):
    if n < 10:
        digits.append(str(n))
        return
    digits.append(str(n % 10))
    write_reversed(n // 10)
```

**Base case** `n < 10` hai: ek digit bacha, to use likho aur ruko. **Recursive case** `n % 10` ko call se **pehle** likhta hai, taaki wo pehle aaye, aur `n / 10` wali call par bharosa karta hai, jisme ek digit kam hai.

Chalo 1200 par haath se chalate hain, pehli call se shuru karke:

```text
writeReversed(1200): write 0, call writeReversed(120)   text: 0
  writeReversed(120): write 0, call writeReversed(12)   text: 00
    writeReversed(12): write 2, call writeReversed(1)   text: 002
      writeReversed(1): base case, write 1              text: 0021
```

- 1200: aakhri digit 0. Text `0`. 120 ke saath call.
- 120: aakhri digit 0. Text `00`. 12 ke saath call.
- 12: aakhri digit 2. Text `002`. 1 ke saath call.
- 1 10 se chhota hai: 1 likho. Text `0021`. Ho gaya.

> **Note:** Yahan saara likhna **neeche** jaate waqt hota hai. Wapas upar aate waqt frames kuch nahi karte; bas return karte hain. Call se pehle ka code neeche jaate waqt chalta hai, aur hume theek yahi kram chahiye.

Ek galat raasta jo dekhna chahiye: ulta number ki tarah banana, `rev = rev * 10 + n % 10`. 1200 ke liye ye `0`, `0`, `2`, `21` deta hai, aur zero kho jaate hain, kyunki `0 * 10 + 0` ab bhi 0 hai. **Seekh: jab aage ke zero maayne rakhein, to jawab text hai, number nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya digit call se **pehle** likha? Haan.
- Kya base case apna digit likhta hai? Haan, warna `n` ka pehla digit kho jaata.
- Kya har number se pehle buffer khaali kiya? Haan, `main` me.
- Kya `n` 64-bit hai? Haan, aur JavaScript me `BigInt`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam number ki jagah text chunne me tha.

## Jaancho aur seekho

Chalo pehle sample par code chalte dekhte hain: 1200 neeche jaate 0, 0, 2 likhta hai, base case 1 likhta hai, phir 7 turant base case.

[[visual:reverse-digits-dry-run]]

### Time complexity kya hai?

Har digit ki ek call, to `d` digits ke liye `O(d)`, zyada se zyada 19. Saare numbers ke liye time complexity `O(t · d)` hai.

### Space complexity kya hai?

Stack par zyada se zyada 19 frames aur buffer me 19 characters, to `O(d)`.

### Dilchasp observations

- Call se **pehle** likhna ulta kram deta hai; call ke **baad** likhna asli kram. Ek line tay karti hai, jaise count-up wali samasya me.
- Yahan base case asli kaam karta hai: wo `n` ka pehla digit likhta hai.
- 121 jaise palindrome bina badle aate hain, jo ek jaldi self-test hai.

### Aam galtiyan

- Text ki jagah number banana: 1200 21 print karta hai.
- Call ke baad likhna: digits asli kram me aate hain.
- Aisa base case jo bina likhe return kare: `n` ka pehla digit gayab.
- Numbers ke beech buffer khaali karna bhool jaana.

### Edge cases jo hamare tests jaanchte hain

Ek-digit numbers, ek ya kai zeros par khatam hone wale numbers (10, 90, 900, 10^18), beech me zero, palindromes, aur 19 digits tak har lambai ke lambe numbers.

### Interview follow-ups

- "Ulta number ki tarah lautao, aur batao kab fail hota hai." Ye aage ke zero kho deta hai, aur hamare se bade 19-digit inputs (jaise 1000000000000000039) par ulta 64 bits me overflow hota hai.
- "Digits ulte kram me beech me space ke saath print karo." Pehle ko chhod kar har digit se pehle space jodo.

**Reflection naye idea ko purane se jodta hai: `% 10` aur `/ 10` wala digit loop yahan recursion se milta hai, aur likhne ki jagah, call se pehle, ulta kram muft me de deti hai.**
