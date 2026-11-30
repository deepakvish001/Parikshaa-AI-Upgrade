## Samasya

**`n` students ek line me khade hain. Pehle ko aakhri ke saath, doosre ko second-last ke saath, aur aise hi jodo, aur har joda apni line me print karo. Agar `n` odd hai, to beech wale student ko aakhir me akela print karo. Ise ek function `printPairs(a)` ki tarah likho.**

```text
Input                       Output
9                           12 6
12 31 8 27 50 3 19 44 6     31 44
                            8 19
                            27 3
                            50
```

Box `0` (badge `12`) box `8` (badge `6`) ke saath joda banata hai, box `1` box `7` ke saath, aur aise hi. 4 jodon ke baad box `4` beech me bachta hai, isliye `50` akela print hota hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Agar ginti odd ho to?" wahi sawaal hai jis par ye poori samasya bani hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` badge numbers milte hain aur hum unhe array `a` me rakhte hain, baayan sira index `0` par, daayan sira index `n - 1` par.
- Ek **joda** matlab baayen taraf ka ek box aur daayen taraf ka uska aaina box.
- Har joda **ek baar** print hota hai, baayan badge pehle, bahar se andar.
- Agar `n` odd hai, to **beech wale student** ka koi partner nahi, aur wo aakhri line me **akela** print hota hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void printPairs(const vector<int>& a) {
    int n = a.size();
    // print the pairs from the outside in
    // if n is odd, print the middle one alone
}
```

Loop abhi nahi pata. Par do kaam pata hain: pehle jode, phir shayad ek akeli line.

### Line ke baare me sawaal

- Kya sirf ek student ho sakta hai? **Haan**, `n = 1`. Tab koi joda nahi aur wo student akela print hota hai.
- Kya `n` even ho sakta hai? **Haan**. Tab sabka partner hai aur kuch bhi akela print nahi hota.
- Kya do students ka badge same ho sakta hai? **Haan**. Hum badges print karte hain; unki tulna kabhi nahi karte.

### Output ke baare me sawaal

- Kitni lines? **`n / 2` jode wali lines**, neeche round karke, aur `n` odd ho to **ek** line aur.
- Jode ke andar kaunsa badge pehle aata hai? **Baayen wala**.
- Kya koi joda do baar, dono taraf se, print ho sakta hai? **Nahi**. Yahi jaal hai.

> **Note:** Code se pehle output ki lines ginna ek mazboot sanity check hai. `n = 9` ke liye hum `4 + 1 = 5` lines ki ummeed karte hain; koi aur ginti matlab bug.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain, indexes me likhe hue.

```text
n = 4:  (0, 3) (1, 2)
```

**Kyun ye example?** Ye sabse aasan even case hai. Har student ka partner hai, aur beech ke do students, boxes `1` aur `2`, aapas me joda banate hain.

```text
n = 5:  (0, 4) (1, 3) then 2 alone
```

**Kyun ye example?** Ye sabse chhota odd case hai jisme jode bhi hain. Box `2` khud apna aaina hai, isliye wo akela print hota hai.

```text
n = 1:  0 alone
```

**Kyun ye example?** Ye edge case hai: zero jode aur ek beech wala. Jo loop kabhi chalta hi nahi, uske baad bhi beech wali line aani chahiye.

Haath se chalane ke liye hum pehla sample (`n = 9`) lenge: usme chaar jode aur ek beech wala student hai.

Kuch observations:

- Har jode me dono indexes ka jod `n - 1` hota hai: `n = 5` par `0 + 4 = 4`, `1 + 3 = 4`. To **box `i` ka partner box `n - 1 - i` hai**.
- Baayan index har baar `1` badhta hai, aur daayan index `1` ghatta hai. Dono beech me milte hain.
- Jode **`n / 2`** hain (neeche round karke). Jab `n` odd ho, to index `n / 2` wala box beech wala hai.

### Brute force

Sabse seedha idea: har student par chalo, partner dhoondho, aur joda sirf baayen student se print karo taaki wo ek hi baar aaye.

```python
for i in range(n):
    p = n - 1 - i
    if i < p:
        print(a[i], a[p])
    elif i == p:
        middle = a[i]
```

Agar loop ke baad `middle` print karein to ye sahi hai. Par ye saare `n` students par jaata hai, aur aadhe chakkar kuch nahi karte, bas pehle print ho chuke jode ko chhodte hain. Isme ek extra check, `i < p`, bhi chahiye jisme galti aasaan hai.

### Optimal

Chalo observations ka use karte hain. Hume pata hai ki jode theek `n / 2` hain, to loop theek `n / 2` baar chalta hai. Phir, alag se, beech wale ko sambhalte hain:

```python
def print_pairs(a):
    n = len(a)
    m = n // 2
    for i in range(m):
        j = n - 1 - i
        print(a[i], a[j])
    if n % 2 == 1:
        print(a[m])
```

Chalo pehle sample par haath se chalate hain, `i = 0` se shuru karke, `n = 9` ke saath, to `m = 4`:

- `i = 0`: `j = 8`. `12 6` print karo.
- `i = 1`: `j = 7`. `31 44` print karo.
- `i = 2`: `j = 6`. `8 19` print karo.
- `i = 3`: `j = 5`. `27 3` print karo. Loop ruk jaata hai, kyunki `i` ab `4 = m` hota.
- `9 % 2 = 1`, to `n` odd hai. `a[4] = 50` akela print karo.

Ye 5 lines hain, jaisa expected hai.

> **Note:** Yahan `m = n / 2` do kaam karta hai: ye jodon ki ginti hai, aur jab `n` odd ho to beech wale box ka index bhi. Ek chhota variable, do baar use, code ko chhota aur dono hisson ko ek-doosre se mela hua rakhta hai.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar "surakshit rehne ke liye" saare `n` students par loop chalate hain. Pehle sample par ye chaar sahi jode print karta hai, phir `50 50`, aur phir aage `3 27`, `19 8`, `44 31` aur `6 12`: wahi jode dobara, doosri taraf se dekhe hue. **Seekh: jab loop dono siron se kaam kare, to use beech me rukna chahiye.**

Do aur galat raaste. Jodon ke baad ruk jaana aur `if` bhool jaana, `n` odd hone par har baar beech wale student ko kho deta hai. "Beech wale ko shaamil karne ke liye" `(n + 1) / 2` baar loop chalana beech wale ko khud ke saath jode ki tarah print karta hai, jaise `50 50`.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop `n / 2` baar chalta hai? Haan, `i` `0` se `n / 2 - 1` tak.
- Kya partner `n - 1 - i` hai, `n - i` nahi? Haan: `i = 0` ke liye aakhri box, `n - 1`, hona chahiye.
- Kya beech wala loop ke **baad** aur **sirf** `n` odd hone par print hota hai? Haan.
- Kya `n = 1` chalta hai? Loop `0` baar chalta hai, aur beech wala `a[0]` print hota hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam jode ginne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko joda-dar-joda chalte dekhte hain: `i` daayen chalta hai, `j` baayen, aur aakhir me beech wala box akela print hota hai.

[[visual:pair-up-dry-run]]

### Time complexity kya hai?

Loop `n / 2` baar chalta hai aur beech wala check ek baar, to `printPairs` `O(n)` hai. Input padhna bhi `O(n)` hai, isliye kul Time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: bas `i`, `j` aur `m`. Input array `O(n)` hai.

### Dilchasp observations

- Niyam `i + j = n - 1` "aaina" wala niyam hai. Ye phir aata hai jab bhi tum array ulta karte ho, palindrome jaanchte ho ya dono sire badalte ho.
- Ek-doosre ki taraf chalte do pointers `n / 2` kadam baad milte hain. Agar dono ek hi box par pahunchein, to `n` odd tha.
- Brute force aur optimal ek jaisi lines print karte hain; optimal bas jaanta hai ki kab rukna hai.

### Aam galtiyan

- `n` odd hone par beech wale student ko bhool jaana.
- Saare `n` par loop chalana, jisse har joda do baar print hota hai.
- `(n + 1) / 2` baar loop chalana, jo beech wale ko khud se jod deta hai.
- Partner ke liye `n - i` lena, jo `i = 0` par `a[n]` padhta hai.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, `n = 2`, `n = 3`, odd aur even `n`, even line ke beech ke do students, saare badges barabar, aaina line jisme har joda barabar hai, sabse bada aur sabse chhota badge, aur 50,000 aur 49,999 students wali lambi lines.

### Interview follow-ups

- "Har jode ka jod print karo." Wahi loop, bas `a[i] + a[j]` print karo.
- "Array ko apni jagah par ulta karo." Wahi jode, par print karne ki jagah `a[i]` aur `a[j]` ko swap karo.

**Reflection naye idea ko purane se jodta hai: `n - 1` se neeche wala ulta loop aur `0` se upar wala seedha loop ek hi safar hain; dono ko jodne par wo `n / 2` kadam baad beech me milte hain.**
