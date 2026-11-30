## Samasya

**Hume non-decreasing kram me `n` heights, array ke aakhir me ek khaali box, aur ek nayi height `x` milti hai. Hume `x` ko uski jagah par rakhna hai, barabar heights ke baad, badi heights ko ek box right shift karke, aur ek function `insertInSorted(a, size, x)` se wo box return karna hai jahan `x` gaya.**

```text
Input                    Output
7 12                     4
3 8 12 15 19 26 40       3 8 12 12 15 19 26 40
```

`12` se badi chaar heights har ek ek box right jaati hain. Ek student pehle se `12` ka hai, isliye naya `12` uske baad, box `3` me khada hota hai, jo position `4` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- `a` me non-decreasing kram me `size` heights hain aur **ek khaali box**, `a[size]`.
- Call ke baad saare `size + 1` boxes me nayi line hai, abhi bhi kram me.
- **Ties: `x` barabar heights ke baad jaata hai.** Isse wo position badalti hai jo hum print karte hain.
- Hum **box index** (`0` se) return karte hain. Harness use plus `1` karke print karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int insertInSorted(vector<int>& a, int size, int x) {
    int i = size - 1;
    // move the bigger heights right, find the hole
    return i + 1;
}
```

Ye lesson wala insert hai, ek farak ke saath: hume position nahi milti. Shift karte-karte hum use dhoondhte hain.

### Array ke baare me sawaal

- Kya line khaali ho sakti hai? **Nahi**. `size` kam se kam 1 hai.
- Kya ye sorted hai? **Haan**, non-decreasing. Iske bina "uski jagah" ka koi matlab nahi hota.
- Kya heights dohra sakti hain? **Haan**. Isiliye tie ka niyam hai.
- Kya ek aur ke liye jagah hai? **Haan**. Harness ne `a` ko ek box lamba banaya hai.

### x ke baare me sawaal

- Kya `x` har height se chhota ho sakta hai? **Haan**. Tab sab hilte hain.
- Kya `x` har height se bada ho sakta hai? **Haan**. Tab koi nahi hilta, aur `x` khaali box me jaata hai.
- Kya `x` kuch heights ke barabar ho sakta hai? **Haan**. Tab wo unme se aakhri ke baad jaata hai.

### Output ke baare me sawaal

- Line 1 `1` se `size + 1` tak ki ek position hai. Line 2 me `size + 1` numbers hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
x = 12:  3 8 12 15 19 26 40  ->  3 8 12 12 15 19 26 40   (position 4)
```

**Kyun ye example?** `x` beech me aata hai, chaar heights ko hilna hai, aur ek height `x` ke barabar hai. Ye shift aur tie ka niyam dono jaanchta hai.

```text
x = 1000000:  5 5 70 900  ->  5 5 70 900 1000000   (position 5)
```

**Kyun ye example?** `x` sabse bada hai. Kuch nahi hilta, aur phir bhi `x` ko khaali box me likhna hai.

```text
x = 1:  2 3 4  ->  1 2 3 4   (position 1)
```

**Kyun ye example?** `x` sabse chhota hai. Har height hilti hai, aur `x` box `0` me jaata hai.

Hum pehla example haath se chalayenge: isme asli shift bhi hai aur tie bhi.

Kuch observations:

- `x` us aakhri height ke theek baad jaata hai jo `x` se **badi nahi** hai. Har badi height uske right me hai.
- Badi heights array ke aakhir me ek block hain, kyunki array sorted hai.
- Us block ko ek box right khisakane se theek ek khaali jagah banti hai, aur wahi jagah `x` ki hai.

### Brute force

Pehla idea: teen hisson me ek nayi list banao.

```python
b = []
for v in a:
    if v <= x:
        b.append(v)
pos = len(b)
b.append(x)
for v in a:
    if v > x:
        b.append(v)
```

Ye sahi hai aur `O(n)` hai, aur `pos + 1` hi position hai. Par ye `n + 1` boxes ka doosra array banata hai, jabki hamare paas pehle se ek khaali box hai. Chalo usi ko use karte hain.

### Optimal

Hum **aakhir** se chalte hain. `i` aakhri height se shuru hota hai. Jab tak `a[i] > x` hai, hum `a[i]` ko ek box right copy karte hain aur ek kadam left jaate hain. Jab loop rukta hai, box `i + 1` khaali jagah hai.

```python
def insert_in_sorted(a, size, x):
    i = size - 1
    while i >= 0 and a[i] > x:
        a[i + 1] = a[i]
        i -= 1
    a[i + 1] = x
    return i + 1
```

Chalo `3 8 12 15 19 26 40` par `x = 12` ke saath haath se chalate hain. Khaali box `7` me `0` hai. Is baar hum index `6` se shuru karte hain, kyunki shift aakhir se chalta hai:

- `i = 6`: `40 > 12`. `a[7] = 40`. `i = 5`.
- `i = 5`: `26 > 12`. `a[6] = 26`. `i = 4`.
- `i = 4`: `19 > 12`. `a[5] = 19`. `i = 3`.
- `i = 3`: `15 > 12`. `a[4] = 15`. `i = 2`.
- `i = 2`: `12 > 12` false hai. Ruko.
- `a[3] = 12`. `3` return karo; harness `4` print karta hai.

Line `3 8 12 12 15 19 26 40` hai. Sahi.

Ek galat raasta jo dekhna chahiye: "Aage se shift karo: box `p` dhoondho, phir `for (i = p; i < size; i++) a[i + 1] = a[i]`." `10 20 30 40` par `x = 15` ke saath, `p = 1`. Phir `a[2] = 20`, `a[3] = 20`, `a[4] = 20`. `30` aur `40` gaye. **Seekh: jab values right jaati hain, to right end se shuru karo, taaki har value uska box overwrite hone se pehle copy ho jaaye.**

Do aur galtiyan:

- `a[i] >= x` lene se barabar heights bhi hilti hain, isliye `x` unke **pehle** jaata hai. Line waisi hi dikhti hai, kyunki barabar numbers ek jaise dikhte hain, par position galat hai. Sirf position wali line ise pakadti hai.
- "`x` se badi pehli height" dhoondhna aur sirf tab insert karna jab wo mile. Jab `x` sabse bada ho, kuch nahi milta aur `x` kabhi likha hi nahi jaata. Hamara loop ye case muft me sambhalta hai: wo chalta nahi, aur `a[size] = x`.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `i` `size - 1` se, yaani aakhri height se, shuru hota hai? Haan.
- Kya `a[i]` se **pehle** `i >= 0` jaancha jaata hai, taaki hum kabhi `a[-1]` na padhein? Haan.
- Kya test `a[i] > x` hai, taaki barabar heights aage rahein? Haan.
- Kya har case me loop ke baad `x` likha jaata hai? Haan.
- Kya hum `i + 1`, yaani `x` ka box, return karte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko ek-ek shift karke chalte dekhte hain.

[[visual:insert-sorted-dry-run]]

### Time complexity kya hai?

`x` se badi har height ek baar hilti hai, aur chalna pehli aisi height par ruk jaata hai jo badi nahi hai. Sabse bure case me (`x` sabse chhota) har height hilti hai, isliye time complexity `O(n)` hai. Sabse badi value daalne ka kharcha `O(1)` hai.

### Space complexity kya hai?

`O(1)` extra: ek index. Khaali box hume diya gaya tha.

### Dilchasp observations

- Dhoondhna aur shift karna ek hi loop hai: jagah banaate-banaate hum jagah dhoondh lete hain.
- `a[i] > x` ya `a[i] >= x` tay karta hai ki barabar values ke beech `x` kahan jaata hai. Dono me se koi bhi sorted kram nahi todta.
- Jawab wali position "kitni heights `x` se badi nahi hain" plus `1` hai.

### Aam galtiyan

- Aage se shift karna: ek value har box me copy ho jaati hai.
- `>` ki jagah `>=`: `x` barabar values se pehle jaata hai.
- `x` ke sabse bada hone wala case bhoolna.
- `i >= 0` jaanchne se pehle `a[i]` padhna: `x` sabse chhota ho to out of bounds.

### Edge cases jo hamare tests jaanchte hain

Ek student (barabar ya lamba), `x` sabse chhota, `x` sabse bada, har height `x` ke barabar, beech me ties, `x` sabse badi height ke barabar, aur `10^5` students wali lines.

### Interview follow-ups

- "Di gayi position par daalo." Aakhir se us position tak shift karo, phir likho.
- "Kai values ek-ek karke daalo." Har insert `O(n)` hai, isliye kai inserts jud jaate hain; aage tum aise structures dekhoge jo isse behtar karte hain.

**Reflection naye idea ko purane se jodta hai: insert-in-sorted lesson wala shift-right insert hai, jahan loop ka test position bhi dhoondh leta hai.**
