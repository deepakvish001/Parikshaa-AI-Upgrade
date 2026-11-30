## Samasya

**`n` laddoo wala box `floor(n / 2)` aur `ceil(n / 2)` ke boxes me toda jaata hai, jab tak har box me 1 na ho. Kabhi bane har box ko gino, pehla box bhi.**

```text
Input    Output
5        1
1        3
2        5
3        9
5        11
6
```

3 ka box 1 aur 2 banta hai, aur 2 phir 1 aur 1: paanch boxes. 1 ka box kabhi nahi tootta: ek box.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal zaroori hain: "hum theek kya gin rahe hain?" aur "jawab kitna bada ho sakta hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Har order `n` laddoo ke **ek box** se shuru hota hai.
- 1 se zyada laddoo wala box **do naye boxes** banata hai.
- Hum **kabhi bane har box** ko ginte hain: pehla box, beech ke boxes aur 1 wale boxes.
- `n = 1` ka jawab **1** hai, 0 nahi.
- `n` **2 · 10^9** tak ho sakta hai, to hum boxes ek-ek karke nahi tod sakte.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long countBoxes(long long n) {
    // base case: n == 1, this box is the only box
    // otherwise: this box + the boxes from its two halves
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek number leta hai aur ek ginti lautata hai, aur ginti badi ho sakti hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**, aur jawab 1 hai.
- `n` kitna bada hai? **2 · 10^9 tak.** Ye abhi bhi `int` me aata hai.
- Kitne orders? **1000 tak.**

### Output ke baare me sawaal

- Kya jawab hamesha `n` se bada hai? `n > 1` ke liye **Haan**: sirf 1 wale boxes hi `n` boxes hain.
- Kya jawab `int` me aata hai? **Nahi.** `n = 2 · 10^9` ke liye ye `3999999999` hai.

> **Note:** Input 32 bits me aata hai aur output nahi. Hamesha poochho ki jo value tum **print** karte ho wo kitni badi hai, sirf wo nahi jo tum padhte ho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 1   ->  [1]                         ->  1 box
```

**Kyun ye example?** Ye base case hai. Kuch nahi tootta, to pehla box hi akela box hai.

```text
n = 3   ->  [3] -> [1] [2] -> [1] [1]    ->  5 boxes
```

**Kyun ye example?** Batwara barabar nahi hai: `floor(3 / 2) = 1` aur `ceil(3 / 2) = 2`. Sirf ek hissa phir tootta hai.

```text
n = 6   ->  [6] -> [3] [3] -> each [3] makes 5 boxes  ->  1 + 5 + 5 = 11
```

**Kyun ye example?** Ye ek aisa jawab use karta hai jo hume pehle se pata hai. 3 ke boxes dobara banane ki zaroorat nahi.

Chalo `n = 5` ka poora recursion tree banate hain. Har line ek call hai, yaani ek box:

```text
boxes(5)
  boxes(2)
    boxes(1)
    boxes(1)
  boxes(3)
    boxes(1)
    boxes(2)
      boxes(1)
      boxes(1)
```

Nau lines, nau boxes. Inme paanch leaves hain, yaani 1 wale boxes. Chaar andar ke boxes hain jo toote.

Kuch observations:

- Ab tak ke jawab 1, 3, 5, 9, 11 hain, `n` = 1, 2, 3, 5, 6 ke liye. Har ek **2n − 1** hai.
- Leaves hamesha 1 ke `n` boxes hain, kyunki koi laddoo kabhi khota nahi.
- Har todna ek box ko do banata hai, to wo theek ek leaf jodta hai. 1 leaf se `n` leaves tak jaane ke liye `n − 1` baar todna padta hai, to `n − 1` andar ke boxes.
- Leaves aur andar ke boxes: `n + (n − 1) = 2n − 1`.

### Brute force

Seedha idea hai niyam ko recursion se follow karna:

```python
def count_boxes(n):
    if n == 1:
        return 1
    a = n // 2
    b = n - a
    return 1 + count_boxes(a) + count_boxes(b)
```

Ye sahi hai. Gehraai chhoti hai: har level par box ka size aadha hota hai, to `2 · 10^9` ke liye lagbhag 32 levels. Par **calls ki ginti** boxes ki ginti hai, `2n − 1`. `n = 2 · 10^9` ke liye ye lagbhag `4 · 10^9` calls hain, C++ me bhi kai second. Yaad rakhne ka niyam: **time = calls × har call ka kaam**, aur yahan dikkat calls hain.

### Optimal

Chalo **leap of faith** lete hain. Hum calls ke peeche neeche nahi jaate. Hum maan lete hain ki dono chhoti calls pehle se sahi jawab lautati hain, aur sirf jodne wala step jaanchte hain.

Hamara andaaza hai ki har `k` ke liye `countBoxes(k) = 2k − 1`. Chalo saabit karte hain.

- **Base case:** `countBoxes(1) = 1 = 2 · 1 − 1`. Sahi.
- **Step:** `n > 1` lo, jiske hisse `a` aur `b` hain, jahan `a + b = n`. Dono `n` se chhote hain, to faith se dono andaaze par chalte hain. Phir

```text
countBoxes(n) = 1 + (2a - 1) + (2b - 1)
              = 2(a + b) - 1
              = 2n - 1
```

Andaaza `n` ke liye bhi sahi hai. Ye **induction** hai: leap of faith theek yahi step hai, "chhoton ke liye maan lo". To poore tree me `2n − 1` calls hain, aur hum bina kisi recursion ke `2n − 1` print kar sakte hain.

Ek galat raasta jo dekhna chahiye: "har laddoo apne box me khatam hota hai, aur har todna 2 naye boxes banata hai, to jawab `2n` hai". `n = 2` aazmao: ek baar todna, 2 naye boxes, plus pehla box, 3 hua, 4 nahi. **Seekh: formula par bharosa karne se pehle use sabse chhote cases par jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `n = 1` se **1** aata hai? Haan: `2 · 1 − 1 = 1`.
- Kya jawab **64-bit** number hai? Haan. C++ me `2 * n - 1` likho jab `n` pehle se `long long` ho; `int n` ke saath guna store hone se pehle hi overflow ho jaata hai.
- Kya boxes par koi loop hai? Nahi. Har order `O(1)` hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: `n = 1` ke liye base case, phir har doosre order ke liye formula.

[[visual:laddoo-boxes-dry-run]]

### Time complexity kya hai?

Time complexity har order ke liye `O(1)` hai, to kul `O(t)`. Brute force har order ke liye `O(n)` hai, kyunki wo `2n − 1` calls karta hai.

### Space complexity kya hai?

`O(1)`. Brute force ko `O(log n)` stack frames chahiye, lagbhag 32, jo chhota hai.

### Dilchasp observations

- Tree **sirf `log n` levels gehra** hai par usme **`2n − 1` nodes** hain. Gehraai aur calls ki ginti do alag sawaal hain.
- Batware ki shakal maayne nahi rakhti. Koi bhi niyam jo ek box ko do non-empty boxes me tode, `2n − 1` deta hai.

### Aam galtiyan

- `2n` print karna: ek box zyada.
- Jawab ko `int` me rakhna: `n > 2^30` ke liye wo negative number me ghoom jaata hai.
- Bade `n` par recursion chalana: sahi, par arabon calls.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, do ki powers, odd `n`, `2^30` ke aas-paas ki values jahan jawab `int` ki range se bahar jaata hai, aur `n = 2 · 10^9`.

### Interview follow-ups

- "Do ki jagah teen boxes me todo?" Har todna do leaves jodta hai, to usi leap of faith se phir gino.
- "Kitne boxes me kabhi theek 2 laddoo hote hain?" Kuch `n` ke liye tree banao aur dekho.

**Reflection: calls dekhne ke liye tree banao, phir unhe bina chalaye ginne ke liye leap of faith lo.**
