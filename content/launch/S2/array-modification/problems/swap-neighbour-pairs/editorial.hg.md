## Samasya

**Hume `n` jersey numbers ki ek line milti hai. Hume box `0` ko box `1` se, box `2` ko box `3` se, aur aise hi aage swap karna hai, usi array ke andar, ek function `swapNeighbourPairs(a)` se. Odd `n` par aakhri box ka koi partner nahi hota aur wo rehta hai.**

```text
Input                    Output
9                        4 11 7 25 2 30 9 16 5
11 4 25 7 30 2 16 9 5
```

Chaar jodiyan jagah badalti hain: `11` aur `4`, `25` aur `7`, `30` aur `2`, `16` aur `9`. Nauwe student, `5`, ka koi partner nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` numbers ka ek array `a` milta hai.
- Jodiyan **fixed** hain: `(0, 1)`, `(2, 3)`, `(4, 5)`, ... Box `1` ki jodi kabhi box `2` se nahi banti.
- Odd `n` par **aakhri box rehta hai**. Yahi zaroori hissa hai.
- Hum `a` ko **in place** badalte hain. Function kuch return nahi karta; harness `a` print karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void swapNeighbourPairs(vector<int>& a) {
    int n = a.size();
    // for each pair (i, i + 1): swap
}
```

Do boxes swap karna hum pehle se jaante hain. Sawaal ye hai ki `i` kaise chalta hai aur kab rukta hai.

### Line ke baare me sawaal

- Kya line khaali ho sakti hai? **Nahi**. Kam se kam 1 student hai.
- Kitni lambi ho sakti hai? **10^5 tak**.
- Kya `n` odd ho sakta hai? **Haan**. Tab ek student bach jaata hai.
- Kya do numbers barabar ho sakte hain? **Haan**. Barabar numbers ki jodi swap ke baad bhi waisi hi dikhti hai.

### Numbers ke baare me sawaal

- Number kitna bada hai? **1 se 10^6 tak.** `int` kaafi hai; hum sirf numbers hilaate hain.

### Output ke baare me sawaal

- Ek line, single spaces, saare `n` numbers. Ye kaam harness karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
11 4 25 7 30 2 16 9 5  ->  4 11 7 25 2 30 9 16 5
```

**Kyun ye example?** Lambai odd hai, saare numbers alag. Har jodi aankh se jaanch sakte hain aur dekh sakte hain ki aakhri box rehta hai.

```text
10 20 30 40  ->  20 10 40 30
```

**Kyun ye example?** Lambai even hai. Har student ka partner hai, isliye loop ko bilkul aakhri box tak pahunchna chahiye.

```text
7  ->  7
```

**Kyun ye example?** Ek student. Koi jodi hai hi nahi, isliye loop nahi chalna chahiye.

Hum pehla example haath se chalayenge. Isme chaar jodiyan aur ek bacha hua box hai, to main kadam aur rukna dono dikhte hain.

Kuch observations:

- Har jodi ka pehla box `0, 2, 4, ...` hai: **even indexes**. To `i` `2` se badhta hai, `1` se nahi.
- Jodi `(i, i + 1)` tabhi poori hai jab `i + 1` abhi bhi ek box ho: `i + 1 < n`.
- Kul `n / 2` jodiyan hain (integer division). `n = 9` ke liye ye `4` hai.

### Brute force

Pehla idea: ek nayi list banao, jodi-dar-jodi, pehle doosra partner.

```python
b = []
i = 0
while i < n:
    if i + 1 < n:
        b.append(a[i + 1])
        b.append(a[i])
    else:
        b.append(a[i])
    i += 2
for j in range(n):
    a[j] = b[j]
```

Ye sahi hai aur `O(n)` hai. Par isme doosra array aur bache hue box ke liye ek extra `if` chahiye. In place swap chhota hai.

### Optimal

Hum `i` ko `0, 2, 4, ...` values dete hain jab tak `i + 1 < n` hai, aur `a[i]` ko `a[i + 1]` se swap karte hain.

```python
def swap_neighbour_pairs(a):
    i = 0
    while i + 1 < len(a):
        tmp = a[i]
        a[i] = a[i + 1]
        a[i + 1] = tmp
        i += 2
```

Chalo `11 4 25 7 30 2 16 9 5` par haath se chalate hain, jahan `n = 9`, index `0` se shuru karke:

- `i = 0`: `1 < 9`, `11` aur `4` swap. Ab `4 11 25 7 30 2 16 9 5`.
- `i = 2`: `3 < 9`, `25` aur `7` swap. Ab `4 11 7 25 30 2 16 9 5`.
- `i = 4`: `5 < 9`, `30` aur `2` swap. Ab `4 11 7 25 2 30 16 9 5`.
- `i = 6`: `7 < 9`, `16` aur `9` swap. Ab `4 11 7 25 2 30 9 16 5`.
- `i = 8`: `9 < 9` false hai, to hum rukte hain. Box `8`, yaani `5`, kabhi chhua nahi gaya.

Yahi expected output hai.

Ek galat raasta jo dekhna chahiye: "`i` ko `0` se `n - 2` tak `i += 1` se chalao, aur `a[i]` ko `a[i + 1]` se swap karo." Chalo `10 20 30 40` par aazmaate hain. `i = 0` se `20 10 30 40` milta hai. Ab `i = 1` boxes `1` aur `2` swap karta hai: `20 30 10 40`. Phir `i = 2`: `20 30 40 10`. `10` chalte-chalte aakhir tak pahunch gaya, aur baaki har number ek box left khisak gaya. **Seekh: jab jodiyan ek doosre par nahi chadhti, to index poori jodi phaandta hai, `i += 2`.**

Doosri galti loop ka test hai. `for (i = 0; i < n; i += 2)` aur `n = 9` ke saath, aakhri kadam me `i = 8` hai aur ye `a[9]` chhoota hai. Box `9` hai hi nahi. Java `ArrayIndexOutOfBoundsException` deta hai; C++ aisi memory padhta aur likhta hai jo uski nahi, aur aakhri number kachra ban kar aata hai. Test `i + 1 < n` asli sawaal poochhta hai: **kya partner maujood hai?**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `i` `0` se shuru hota hai? Haan.
- Kya `i` `2` se badhta hai? Haan.
- Kya loop ka test `i + 1 < n` hai? Haan, isliye `a[i + 1]` hamesha maujood hai.
- Kya `a[i]` ko overwrite karne se pehle `tmp` me bachaate hain? Haan.
- `n = 1` par kya loop chhoot jaata hai? Haan, `1 < 1` false hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko jodi-dar-jodi chalte dekhte hain.

[[visual:swap-pairs-dry-run]]

### Time complexity kya hai?

Loop `n / 2` baar chalta hai aur har kadam ek swap hai, isliye time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: index `i` aur ek `tmp`. Brute force ko nayi list ke liye `O(n)` chahiye tha.

### Dilchasp observations

- Jodiyan ek doosre par nahi chadhti, isliye har swap alag hai. Hum unhe kisi bhi kram me kar sakte the.
- `i += 2` even indexes par jaata hai. Odd indexes sirf `i + 1` ban kar chhue jaate hain.
- Poora kaam do baar karo to shuru wali line wapas mil jaati hai: har jodi swap hoti hai aur wapas swap hoti hai.

### Aam galtiyan

- `i += 1`: chadhte hue swaps pehle number ko aakhir tak le jaate hain.
- `i += 2` ke saath test `i < n`: `n` odd ho to `a[n]` padhta hai.
- `tmp` ke bina swap karna, jisse ek number kho jaata hai.
- C++ me `&` bhool jaana: function apni copy badalta hai.

### Edge cases jo hamare tests jaanchte hain

Ek student, ek jodi, odd aur even lambai, barabar numbers ki jodiyan, sabse bade numbers, aur `10^5` aur `99999` students wali lines.

### Interview follow-ups

- "`k` ka har block ulta karo." Yahan blocks ka size `2` hai; general `k` ke liye har block par two-pointer reverse lagao.
- "Linked list me jodiyan swap karo." Wahi idea, par boxes ki jagah links badalte ho.

**Reflection naye idea ko purane se jodta hai: `2` se koodne wala loop jodiyon par seedha loop hai, aur test `i + 1 < n` wahi purana bounds check hai jo partner ke baare me poochha gaya.**
