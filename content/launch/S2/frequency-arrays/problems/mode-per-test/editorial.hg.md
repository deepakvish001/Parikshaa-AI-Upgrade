## Samasya

**Hume `t` din milte hain. Har din `1` se `100000` tak ke sweet codes ki ek list hai. Function `modeOf(a)` ke andar har din ke liye wo code lautana hai jo sabse zyada baar aata hai (tie par sabse chhota), aur dinon ke beech ek shared count array ko saaf rakhna hai.**

```text
Input          Output
2              2
5              9
6 2 6 9 2
4
9 2 9 5
```

Din 1 par codes `6` aur `2` dono do baar aate hain, isliye chhota wala, `2`, jeetta hai. Din 2 par code `9` do baar aata hai aur baaki har code ek baar, isliye `9` jeetta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan `t` aur sizes ke sawaal jawab tay nahi karte, balki ye tay karte hain ki code kitna tez hona chahiye.

Chalo statement ko uske **key hisson** me todte hain:

- Hume kai **din** milte hain, aur har din apni ek chhoti samasya hai. Din aapas me mithaiyan share nahi karte.
- Har din ke liye hum **ek code** lautate hain: jiska count sabse bada hai. Code lautana hai, count nahi.
- **Tie** par hum **sabse chhota** code lautate hain. Ye niyam code me hona chahiye; ye kismat se nahi hoga.
- Count array **ek baar** banta hai, function ke bahar. To din 1 par jo bhi usme likhte hain, wo din 2 par bhi wahin rehta hai, jab tak hum use saaf na karein.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int cnt[MAXV + 1];  // shared by every day

int modeOf(const vector<int>& a) {
    // 1. count this day's codes in cnt
    // 2. pick the code with the biggest count, smallest on a tie
    // 3. set the used boxes back to 0
    return best;
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki teen kaam hain, aur teesra kaam wahi hai jo zyaadatar log bhool jaate hain.

### Dinon ke baare me sawaal

- Kitne din? **10^4 tak.**
- Kya koi din khaali ho sakta hai? **Nahi**. Har din kam se kam 1 sale hai.
- Saare dinon ko milaakar kitne codes? **Zyada se zyada 10^5.**

### Codes ke baare me sawaal

- Sabse chhota aur sabse bada code? **1 aur 100000.** To `100001` boxes har code ko dhak lete hain.
- Kya ek din ke andar codes dohra sakte hain? **Haan**, isiliye to ginte hain.
- Kya ek hi code do alag dinon par aa sakta hai? **Haan**. Theek yahin bina saaf kiya array galat ho jaata hai.

> **Note:** "Kitne test cases hain, aur kul size kya hai?" ye speed ka sawaal hai. `10^4` din guna `100001` boxes lagbhag `10^9` kadam hain, chahe har din me kuch hi sales hon.

### Output ke baare me sawaal

- Har din ka ek code, har line me ek, dinon ke kram me.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
day: 6 2 6 9 2   ->  2
```

**Kyun ye example?** Isme tie hai: `6` aur `2` dono do baar aate hain. Ye "sabse chhota code" wala niyam jaanchta hai. Dhyaan do ki `6` pehle aata hai, to "jo pehle dikhe wahi rakho" galat hoga.

```text
day: 7 7 7   ->  7
```

**Kyun ye example?** Sabse aasan din: sirf ek code. Jawab wahi code hai.

```text
day 1: 6 2 6 9 2
day 2: 9 2 9 5   ->  9
```

**Kyun ye example?** Din 2 `9` aur `2` use karta hai, jo din 1 ne bhi use kiye. Agar din 1 ke counts boxes me reh gaye, to din 2 ko `cnt[2] = 3` aur `cnt[9] = 3` dikhega, aur wo `2` chunega. Sahi jawab `9` hai.

Haath se chalane ke liye hum do din wala example lenge. Isme tie hai aur ye dikhata hai ki reset kyun zaroori hai.

Kuch observations:

- Ek din ke andar ye lesson wala "sabse aam value" hai: gino, phir sabse bada count dhoondho.
- Sabse achha dhoondhne ke liye saare `100001` boxes chalne ki zaroorat nahi. Jeet sirf wahi boxes sakte hain jo is din use hue, aur **wo theek `a` ke codes hain**.
- Saaf karne ke liye bhi yahi sach hai: sirf wahi boxes non-zero ho sakte hain jinhe is din chhua gaya.

### Brute force

Sabse seedha idea: din ke har code ke liye, poora din dobara chalkar gino ki wo kitni baar aata hai.

```python
best = a[0]
for x in a:
    if a.count(x) > a.count(best) or (a.count(x) == a.count(best) and x < best):
        best = x
```

Ye sahi hai, aur isme count array nahi chahiye, to saaf karne ko kuch nahi. Par har `a.count` poora din chalta hai. `10^5` sales wale din me lagbhag `10^10` kadam lagte hain.

### Optimal

Hum shared count array ko teen kadam me use karte hain.

1. **Gino**: `a` ke har `x` ke liye `cnt[x] += 1`.
2. **Chuno**: `best = a[0]` aur `best_count = cnt[a[0]]` se shuru karo. `a` par chalo. Har `x` behtar hai agar `cnt[x] > best_count`, ya counts barabar hon aur `x < best`.
3. **Reset**: `a` ke har `x` ke liye `cnt[x] = 0`. Ek box ko do baar `0` karne me koi nuksaan nahi.

Har kadam `a` par ek walk hai, to ek din ka kharcha `O(n)` hai, `O(100001)` nahi.

Chalo haath se chalate hain, din 1, `6 2 6 9 2`, se shuru karke:

- Gino: `cnt[6] = 2`, `cnt[2] = 2`, `cnt[9] = 1`.
- Chuno: shuru `best = 6`, `best_count = 2`. `x = 2` par: `cnt[2] = 2` barabar hai `2` ke, aur `2 < 6`, to `best = 2`. Baaki kuch nahi badalte. Jawab `2` hai.
- Reset: boxes `6`, `2`, `6`, `9`, `2` ko `0` kiya. Saare boxes phir se `0` hain.

Din 2, `9 2 9 5`:

- Gino: `cnt[9] = 2`, `cnt[2] = 1`, `cnt[5] = 1`.
- Chuno: shuru `best = 9`, `best_count = 2`. Koi aur code `2` tak nahi pahunchta. Jawab `9` hai.
- Reset: boxes `9`, `2`, `9`, `5` wapas `0`.

Print hua: `2`, phir `9`.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar har din ke baad poora array `for v in range(100001): cnt[v] = 0` se saaf karte hain. Jawab sahi aate hain. Par `10^4` dinon ke saath akela ye loop lagbhag `10^9` baar chalta hai, aur Python me kai seconds lagte hain. Doosra galat raasta bilkul saaf na karna hai, jo upar din 2 par `2` deta hai. **Seekh: theek utna saaf karo jitna ganda kiya. Jin codes ko abhi gina, wahi list saaf karne wale boxes ki list hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya tie wala test `x < best` lagata hai, taaki chhota code jeete? Haan.
- Kya `best` din ke ek asli code, `a[0]`, se shuru hota hai, `0` se nahi? Haan.
- Kya reset `return` se **pehle** hota hai? Haan; `return` ke baad ka code kabhi nahi chalta.
- Kya reset `a` par chalta hai, saare boxes par nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehla sample dekhte hain: jis pal best code badalta hai, aur har wo box jo wapas `0` hota hai.

[[visual:mode-per-test-dry-run]]

### Time complexity kya hai?

Har din apne `n` codes par teen walk karta hai, to ek din `O(n)` hai. Saare dinon par time complexity `O(total n)` hai, har tarah ke zyada se zyada lagbhag `10^5` kadam.

### Space complexity kya hai?

Shared count array ke liye `O(100001)`, jo sirf ek baar banta hai, aur ek din ke codes.

### Dilchasp observations

- Reset ka kharcha ginti jitna hi hai. Jo bhi jodte ho, utne hi samay me hata sakte ho.
- Array ek baar banakar saaf karna, har din `100001` boxes ka naya array banane se tez hai.
- Boxes ki jagah `a` par chalkar best chunna bhi samay bachata hai, reset wali wajah se hi.

### Aam galtiyan

- Reset nahi: counts ek din se doosre din me rees jaate hain.
- Har din `100001` boxes ka poora reset: jawab sahi, par kai dinon ke saath bahut dheema.
- Reset `return` ke baad likhna, to wo kabhi chalta hi nahi.
- `best` ko `0` se shuru karna, ya tie ka niyam bhool kar pehla dikha code rakh lena.

### Edge cases jo hamare tests jaanchte hain

Ek sale wala din, codes `1` aur `100000`, aise tie jahan bada code pehle aata hai, har code ek baar, kai dinon par wahi codes, `100000` sales wala ek lamba din, aur `10000` chhote din.

### Interview follow-ups

- "Count bhi lautao." `best` ke saath `best_count` lautao.
- "Codes `10^9` tak jaate hain." Hash map lo, har din saaf karo ya naya banao.

**Reflection naye idea ko purane se jodta hai: reset usi list par chalta hai jis par ginti wala loop, to saaf karna utna hi sasta hai jitna gandagi karna.**
