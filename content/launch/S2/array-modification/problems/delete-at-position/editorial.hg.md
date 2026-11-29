## Samasya

**Hume `n` fares aur ek seat `p` milti hai jo 1 se ginti hai. `deleteAt(a, size, p)` ke andar hume `p`-th fare hatana hai, baad ke har fare ko usi array me ek box left khiska kar, aur naya size return karna hai, jo `size - 1` hai.**

```text
Input                Output
7                    20 15 50 35 10 25
20 35 15 50 35 10 25
2
```

Seat 2 ka fare `35` hai. Wo hat'ta hai, aur uske peeche ke paanchon fares ek seat aage aate hain. Doosra `35` rehta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- `p` ek **jagah hai jo 1 se ginti hai**. Hatane wala box `p - 1` hai.
- Uske **baad** ka har fare **ek box left** jaata hai. Usse pehle ke fares wahi rehte hain.
- Hum `a` ko **in place** badalte hain aur **naya size return** karte hain. Ye zaroori hai: harness sirf pehle naye-size boxes print karta hai.
- Hum **ek jagah** hatate hain, ek value nahi. Doosri jagah ke barabar fares rehte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int deleteAt(vector<int>& a, int size, int p) {
    int pos = p - 1;
    // move a[pos + 1 .. size - 1] one box to the left
    size--;
    return size;
}
```

Array sach me chhota nahi ho sakta. Hum bas uske aakhri box ko **ginna band** karte hain. Isiliye size return hota hai.

### List ke baare me sawaal

- Kya ye khaali ho sakti hai? **Nahi**. Kam se kam 1 passenger hota hai.
- Kitni lambi ho sakti hai? **10^5 tak.**
- Kya do fares barabar ho sakte hain? **Haan**.

### `p` ke baare me sawaal

- Sabse chhota `p`? **1**, aage wali seat. Tab baaki har fare hilta hai.
- Sabse bada `p`? **`n`**, peeche wali seat. Tab kuch nahi hilta; sirf size ghatta hai.

### Output ke baare me sawaal

- Kya output khaali ho sakta hai? **Haan**, jab `n = 1`. Tab hum khaali line print karte hain. Naya size `0` ho to harness yahi karta hai.

> **Note:** Hamesha poochho "kya jawab khaali ho sakta hai, aur tab kya print karein?" Bahut se galat jawab isi ek case se aate hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
20 35 15 50 35 10 25,  p = 2  ->  20 15 50 35 10 25
```

**Kyun ye example?** Chhed aage ki taraf hai, isliye paanch fares hilte hain. Isme ek dohraaya fare `35` bhi hai, to dikhta hai ki sirf ek jagah hat'ti hai.

```text
1 2 3 4 5,  p = 5             ->  1 2 3 4
```

**Kyun ye example?** Aakhri seat. Kuch nahi hilta; sirf size badalta hai. Yahan chalne wala loop bug hai.

```text
40,  p = 1                    ->  (empty line)
```

**Kyun ye example?** Ek passenger. Jawab khaali hai, aur naya size `0` hai.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- Delete ke baad box `i` (jab `i ≥ pos`) me wo fare hai jo box `i + 1` me tha.
- Khaali box **right end** par banta hai, box `size - 1`. Usme ab bhi value hai, par hum use ginte nahi.
- Agar hum aise box me copy karein jiski value abhi hili nahi, to wo value kho jaati hai. To yahan bhi moves ka kram maayne rakhta hai.

### Brute force

Pehla idea: ek nayi list banao aur box `p - 1` chhod do.

```python
b = []
for i in range(n):
    if i != p - 1:
        b.append(a[i])
```

Ye sahi hai aur `O(n)` hai, par isme doosra array lagta hai. Chalo `a` ke andar hi chhed band karte hain.

### Optimal

Chhed box `pos` par hai. Uska right padosi turant usme aa sakta hai: kuch nahi khota, kyunki chhed me wahi fare tha jise hum fenk rahe hain. Phir padosi ka purana box naya chhed hai. To hum **chhed se right end ki taraf** chalte hain:

```python
def delete_at(a, size, p):
    pos = p - 1
    for i in range(pos, size - 1):
        a[i] = a[i + 1]
    size -= 1
    return size
```

Chalo `20 35 15 50 35 10 25` par haath se chalate hain, jahan `size = 7`, `p = 2`, to `pos = 1`. Hum `i = 1` se shuru karte hain:

- `i = 1`: `a[1] = a[2] = 15`. Ab `20 15 15 50 35 10 25`.
- `i = 2`: `a[2] = a[3] = 50`. Ab `20 15 50 50 35 10 25`.
- `i = 3`: `a[3] = a[4] = 35`. Ab `20 15 50 35 35 10 25`.
- `i = 4`: `a[4] = a[5] = 10`. Ab `20 15 50 35 10 10 25`.
- `i = 5`: `a[5] = a[6] = 25`. Ab `20 15 50 35 10 25 25`.
- `i = 6` `< size - 1 = 6` nahi hai, to loop ruk jaata hai. `size` `6` ban jaata hai.

Pehle 6 boxes `20 15 50 35 10 25` hain. Box `6` me purana `25` abhi bhi hai, par wo size ke bahar hai, isliye print nahi hota.

Ek galat raasta jo dekhna chahiye: "Kyun na right se khiskayein, `for i from size - 2 down to pos: a[i] = a[i + 1]`?" Pehla kadam `25` ko box `5` me copy karta hai aur `10` ko hilne se pehle hi **mita** deta hai. Wo `25` baar-baar copy hota hai, aur hume `20 25 25 25 25 25` milta hai. **Lekin ye galat jawab hai!** Ek aur galti hai sahi khiskana par `size--` bhool jaana: tab harness 7 numbers print karta hai, `20 15 50 35 10 25 25`. **Seekh: chhed band karne ke liye chhed ke paas se khiskao, aur size hamesha update karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum `pos = p - 1` lete hain? Haan.
- Kya `i` `pos` se shuru hokar `size - 1` se pehle rukta hai, taaki `a[i + 1]` hamesha asli box ho? Haan.
- Kya hum `size` ghataate hain aur use **return** karte hain? Haan.
- `p = n` par kya loop zero baar chalta hai? Haan.
- `n = 1` par kya naya size `0` hai, taaki harness khaali line print kare? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: fares ek-ek karke left khisakte hain, phir size ghatta hai.

[[visual:delete-position-dry-run]]

### Time complexity kya hai?

Loop `size - 1 - pos` values hilaata hai, `p = 1` par zyada se zyada `n - 1`. To time complexity `O(n)` hai. Aakhri fare hatana `O(1)` hai.

### Space complexity kya hai?

`O(1)` extra: sirf `pos` aur `i`.

### Dilchasp observations

- Insert aur delete ek doosre ki parchhai hain. Insert **end se** right khiskata hai; delete **chhed se** left khiskata hai. Dono me hum wahan se shuru karte hain jahan khaali box hai.
- Delete ke baad array ki lambai wahi rehti hai. Size counter hi use "chhota" banata hai.
- End par bachi copy nuksaan nahi karti, jab tak koi size ke aage nahi padhta.

### Aam galtiyan

- `size--` bhoolna, jisse aakhri fare do baar print hota hai.
- Right end se khiskana, jisse aakhri fare chhed ke baad ke har box me bhar jaata hai.
- `p - 1` bhoolna, jisse galat fare hat'ta hai.
- Loop ko `size - 1` ki jagah `size` tak chalana, jo `a[size]` padhta hai, end ke paar ka box.

### Edge cases jo hamare tests jaanchte hain

`n = 1` (khaali output), `p = 1`, `p = n`, `p = n - 1`, har fare barabar, dohrate fares, aur `p = 1` ke saath `10^5` fares wali lists.

### Interview follow-ups

- "`v` ke barabar har fare hatao, kram bachaate hue." Ek-ek karke hatana `O(n^2)` hai. Lesson wala read/write walk ise ek pass me karta hai.
- "Ek saath kai seats hatao." Pehle unhe mark karo, phir ek read/write pass karo.

**Reflection naye idea ko purane se jodta hai: delete ulta chalaya gaya insert hai, aur dono me size counter array ka sach batata hai.**
