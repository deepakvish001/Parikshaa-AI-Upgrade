## Samasya

**Hume token numbers ka ek roll non-decreasing order me milta hai, jisme koi number repeat ho sakta hai. Har number ki ek copy, kram me, usi array me rakhni hai, aur lautana hai ki kitne numbers bache. Iske liye function `removeDuplicates(a)` ke andar ek write index ka use karo.**

```text
Input                                       Output
10                                          6
204 204 207 207 207 210 215 215 220 231     204 207 210 215 220 231
```

`204` do baar nikla, `207` teen baar aur `215` do baar. Har ek ki ek copy rakhne par `6` numbers bachte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek jawab, "roll sorted hai", poora idea tay kar deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` token numbers milte hain, aur wo **non-decreasing order** me hain: har number apne pichhle wale ke barabar ya usse bada hai.
- Hum **har number ki ek copy** rakhte hain, aur kram wahi rehta hai.
- Hum array ko **in place** badalte hain aur **ginti lautate hain**. Harness ginti aur utne pehle boxes print karta hai. Unke baad ke boxes me kya hai, isse fark nahi padta.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int removeDuplicates(vector<int>& a) {
    int write = 1;
    // walk over a; copy a value to a[write] when it is new
    return write;
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya aata hai (array, reference `&` se), bahar kya jaata hai (ek number), aur ye ki rakhi gayi values boxes `0` se `write - 1` me pahunchni chahiye.

### Roll ke baare me sawaal

- Kya roll khaali ho sakta hai? **Nahi**. Kam se kam 1 token hota hai.
- Kitna lamba ho sakta hai? **10^5 tokens tak.**
- Kya ye sorted hai? **Haan**, non-decreasing.
- Kya koi number repeat ho sakta hai? **Haan**, kitni bhi baar, poore roll par bhi.

> **Note:** "Kya ye sorted hai?" yahan sabse zaroori sawaal hai. Roll sorted hai, isliye ek number ki saari copies **bagal-bagal** me hoti hain. Repeat sirf apne theek pichhle value jaisa ho sakta hai.

### Output ke baare me sawaal

- Line 1 me ginti `m`, line 2 me `m` numbers single spaces ke saath. Kyunki `n ≥ 1`, isliye `m ≥ 1`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
204 204 207 207 207 210 215 215 220 231   ->  204 207 210 215 220 231
```

**Kyun ye example?** Isme 2 aur 3 lambai ke runs hain, akeli values hain, aur bilkul aakhir me bhi ek akeli value hai. Ye pehla sample hai, aur haath se chalane ke liye hum isi ko lenge.

```text
7 7 7 7   ->  7
```

**Kyun ye example?** Poora roll ek hi run hai. Jawab me sirf ek value hai, isliye ginti `1` honi chahiye, na `0` aur na `4`.

```text
5 5 7 7 9 9   ->  5 7 9
```

**Kyun ye example?** Har value repeat hoti hai. Jo idea galat box se tulna karta hai, jaise hamesha `a[0]` se, wo yahan extra copies rakh leta hai.

Kuch observations:

- `a[0]` **hamesha rakha jaata hai**: usse pehle kuch nahi hai.
- Value theek tab nayi hai jab wo **aakhri rakhi gayi value se alag** ho.
- Rakhi gayi values sirf left jaati hain ya wahin rehti hain, kabhi right nahi. Isliye hum unhe usi array me likh sakte hain jise hum padh rahe hain.

### Brute force

Sabse seedha idea: ek nayi list banao, aur har value tabhi jodo jab wo nayi list me pehle se na ho.

```python
kept = []
for v in a:
    if v not in kept:
        kept.append(v)
```

Ye sahi hai, aur roll sorted na ho tab bhi chalta hai. Par `v not in kept` har baar poori nayi list par chalta hai. `10^5` alag numbers ke saath ye lagbhag `5·10^9` kadam hain, bahut dheema. Ye ek doosri list bhi leta hai, jabki samasya in place kaam maangti hai.

### Optimal

Hum lesson wala **write index** use karte hain. `read` har box par chalta hai. `write` saaf hisse ka agla khaali box hai. Saaf hissa `a[0]` se `a[write - 1]` tak hai, aur uski aakhri value `a[write - 1]` hai.

```python
def remove_duplicates(a):
    write = 1
    for read in range(1, len(a)):
        if a[read] != a[write - 1]:
            a[write] = a[read]
            write += 1
    return write
```

Chalo pehle sample par haath se chalate hain, index `0` se shuru karke. `a[0] = 204` rakha jaata hai, to `write = 1`.

- `read = 1`: `a[1] = 204`, aakhri rakha `a[0] = 204`. Barabar, chhod do.
- `read = 2`: `207 != 204`. `a[1]` me copy, `write = 2`.
- `read = 3` aur `read = 4`: dono `207`, `a[1] = 207` ke barabar. Chhod do.
- `read = 5`: `210 != 207`. `a[2]` me copy, `write = 3`.
- `read = 6`: `215 != 210`. `a[3]` me copy, `write = 4`.
- `read = 7`: `215`, barabar. Chhod do.
- `read = 8`: `220 != 215`. `a[4]` me copy, `write = 5`.
- `read = 9`: `231 != 220`. `a[5]` me copy, `write = 6`.

Hum `6` lautate hain, aur boxes `0` se `5` me `204 207 210 215 220 231` hai.

Ek galat raasta jo dekhna chahiye: aksar pehli koshish hoti hai "`a[i]` rakho jab `a[i] != a[i + 1]`". Ye natural lagta hai, par loop ko `n - 2` par rukna padta hai taaki `a[i + 1]` maujood ho, aur tab aakhri value kabhi nahi rakhi jaati: hamare sample par ye `231` ke bina `5` numbers print karta hai. Doosri galti hai `a[write - 1]` ki jagah `a[0]` se tulna: `5 5 7 7 9 9` par ye `5 7 7 9 9` rakh leta hai. **Seekh: aakhri rakhi value se tulna karo, jo `a[write - 1]` hai; aise padosi se nahi jo shayad maujood hi na ho, aur kisi fixed box se bhi nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `write` `1` se shuru hota hai, kyunki `a[0]` hamesha rakha jaata hai? Haan.
- Kya `read` `1` se shuru hota hai? Haan, `a[0]` pehle se apni jagah par hai.
- Kya hum `a[write - 1]` se tulna karte hain? Haan.
- Kya hum `write` lautate hain, `n` nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `read` kahan naya number dhoondhta hai aur `write` use kahan rakhta hai.

[[visual:sorted-duplicates-dry-run]]

### Time complexity kya hai?

`read` har box par ek baar jaata hai, aur har baar ek tulna aur zyada se zyada ek copy hoti hai, isliye time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: do indexes. Hum wahi array badalte hain jo caller ne diya.

### Dilchasp observations

- Sorted order ki wajah se ek tulna kaafi hai. Unsorted roll me repeat door ho sakta hai, aur tab zyada kaam lagta.
- `write` kabhi `read` se aage nahi jaata, isliye copy kabhi aisi value nahi mitaati jo abhi padhi nahi gayi.
- Box `write - 1` ke baad ki purani values abhi bhi wahin hain. Ginti caller ko batati hai ki saaf hissa kahan khatam hota hai.

### Aam galtiyan

- `a[i + 1]` se tulna karna aur aakhri value kho dena.
- Aakhri rakhi value ki jagah `a[0]` se tulna.
- `write` ki jagah `n` lautana, jisse purane boxes bhi print ho jaate hain.
- `write` ko `0` se shuru karke `a[write - 1]` padhna, jo `a[-1]` hai.

### Edge cases jo hamare tests jaanchte hain

Ek token, do barabar aur do alag tokens, bina repeat ka roll, ek lamba run wala roll, aakhir me run, har value do baar, sabse bada number `1000000`, aur `100000` tokens wale roll.

### Interview follow-ups

- "Har value ki zyada se zyada do copies rakho." Tab `a[write - 2]` se tulna karo, aur `write` ko `2` se shuru karo.
- "Agar array sorted na ho to?" Tab repeats bagal me nahi hote, aur pehle set ya sorting chahiye.

**Reflection naye idea ko purane se jodta hai: ye wahi write index hai jo value hatane me tha, bas "rakhein ya nahi?" wala test ab aakhri rakhe box ko dekhta hai.**
