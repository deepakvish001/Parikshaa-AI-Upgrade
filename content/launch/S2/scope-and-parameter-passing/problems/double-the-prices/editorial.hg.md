## Samasya

**Hume daamon ki ek list milti hai. Function `doubleAll(a)` ko caller ke apne array ke andar har daam double karna hai, aur kuch return nahi karna. Phir `main` array print karta hai.**

```text
Input                Output
5                    24 90 14 200 6
12 45 7 100 3
```

Har daam apne hi box me double hota hai. Kram wahi rehta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek sawaal baaki sabse zaroori hai: "Function nayi list lautata hai, ya jo mili usi ko badalta hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai, yaani **items ki ginti**, aur phir `n` **daam**.
- Function **kuch return nahi karta**. Ye zaroori hai: `main` ko naye daam tabhi dikhenge jab function **caller ke boxes badle**.
- `main` wahi **same array** print karta hai jo usne bheja tha. Function ka lautaya kuch bhi print nahi hota.
- Double daam `4000000000` tak pahunch sakta hai, jo **kisi bhi 32-bit `int` se bada** hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void doubleAll(vector<long long>& a) {
    // change a[0], a[1], ..., a[n - 1] where they stand
}
```

Loop abhi nahi pata. Par do baatein pehle se pata hain: **koi return value nahi hai**, aur `&` ki wajah se `a` **`main` ke vector ka hi doosra naam** hai, uski copy nahi.

### List ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Kam se kam 1 item hota hai.
- Kitni lambi ho sakti hai? **5·10^4 items tak.**
- Kya do daam barabar ho sakte hain? **Haan**. Phir bhi har ek apna alag box hai.

### Daamon ke baare me sawaal

- Kya daam 0 ya negative ho sakta hai? **Nahi**. 1 se 2·10^9 tak.
- Kya double `int` me samaata hai? **Nahi**. `1073741824 * 2 = 2147483648`, jo sabse bade `int` `2147483647` se ek zyada hai.

> **Note:** "Jawab kitna bada ho sakta hai?" aur "Input kitna bada hai?" alag sawaal hain. Yahan input `int` me samaata hai, par jawab nahi.

### Output ke baare me sawaal

- Ek line, `n` numbers, single spaces. Ye harness hamare liye print karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
12 45 7 100 3   ->  24 90 14 200 6
```

**Kyun ye example?** Alag-alag daamon ki ek normal list. Har box aankh se jaanch sakte hain.

```text
5 5 5           ->  10 10 10
```

**Kyun ye example?** Barabar daam. Har box ko ek baar double hona hai, "poori list ke liye 5 ko ek baar double karna" nahi.

```text
1073741823 1073741824   ->  2147483646 2147483648
```

**Kyun ye example?** Ye `int` ke kinaare par hai. Pehla double abhi bhi samaata hai, doosra nahi. `int` wala program doosre ke liye `-2147483648` print karta hai.

Haath se chalane ke liye hum pehla example lenge. Paanch boxes pattern dekhne ke liye kaafi hain aur dimaag me rakhne ke liye chhote.

Kuch observations:

- Har naya daam sirf **usi box** ke purane daam par nirbhar hai. Kisi box ko padosi ki zaroorat nahi.
- To hum har jawab purani value ke **upar** likh sakte hain. Purana daam dobara kabhi nahi chahiye.
- Asli sawaal ganit ka nahi hai. Sawaal ye hai ki function **kiske boxes** me likh raha hai.

### Brute force

Sabse seedha idea: ek nayi list banao, usme har daam ka double daalo, aur nayi list print karo.

```python
doubled = []
for p in prices:
    doubled.append(p + p)
print(" ".join(map(str, doubled)))
```

Ye sahi numbers print karta hai. Par dukaan ne jo maanga wo nahi karta: Sharma ji ki apni list kabhi nahi badalti, aur hum `n` numbers ki do lists rakhte hain. Hamare problem me function kuch return nahi karta, to uske andar bani nayi list bas kho jaati hai.

### Optimal

Hum caller ka array **in place** badalte hain. Ek loop, har box ke liye ek line:

```python
def double_all(a):
    for i in range(len(a)):
        a[i] = a[i] * 2
```

C++ me parameter `vector<long long>& a` hai; Java me `long[] a`. Java **reference** ki copy banata hai, par dono references **same boxes** ki taraf ishaara karte hain, isliye `a[i] = ...` `main` tak pahunchta hai.

Chalo `12 45 7 100 3` par haath se chalate hain, index 0 se shuru karke:

- `i = 0`: `a[0] = 12 * 2 = 24`.
- `i = 1`: `a[1] = 45 * 2 = 90`.
- `i = 2`: `a[2] = 7 * 2 = 14`.
- `i = 3`: `a[3] = 100 * 2 = 200`.
- `i = 4`: `a[4] = 3 * 2 = 6`. Loop khatam.

Wapas `main` me array `24 90 14 200 6` hai, aur wahi print hota hai.

Ek galat raasta jo dekhna chahiye: C++ me bahut log `void doubleAll(vector<long long> a)` likhte hain, `&` ke bina. Andar ka code bilkul sahi dikhta hai aur loop sach me paanch numbers double karta hai, par wo ek **copy** hain. Function khatam hote hi copy phenk di jaati hai aur `main` `12 45 7 100 3` print karta hai. Python aur Java me yahi jaal alag dikhta hai: `a = [x * 2 for x in a]` ya `a = new long[n]` sirf **local naam** ko nayi list se jodta hai, aur caller ki list ko koi chhoota bhi nahi. **Seekh: caller ka array badalna ho to uske boxes me `a[i] = ...` likho; parameter ko kabhi naye array se mat jodo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya C++ parameter me `&` hai? Haan.
- Kya hum `a[i] = ...` likhte hain, aur kabhi `a = ...` nahi? Haan.
- Kya boxes 64-bit (`long long`, `long`) hain? Haan.
- Kya loop box `0` aur box `n - 1` dono ko chhoota hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko box-dar-box chalte dekhte hain. Array par nazar rakho: ye caller ka array hai, aur hamare dekhte-dekhte badalta hai.

[[visual:double-prices-dry-run]]

### Time complexity kya hai?

`n` boxes par ek loop, har ek me ek guna, to time complexity `O(n)` hai. Padhna aur print karna bhi `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra. Hum purane daamon ke upar likhte hain, isliye doosra array nahi chahiye. Brute force me `O(n)` extra laga tha.

### Dilchasp observations

- Jo function kuch return nahi karta, wo bhi jawab de sakta hai, **jo mila use badal kar**.
- C++ me `&` bhoolna chupchap hota hai: program compile hota hai, chalta hai aur purani list print karta hai.
- Java me `a[i] = ...` caller tak pahunchta hai, par `a = ...` nahi. Pehla ek box badalta hai, doosra sirf local teer.

### Aam galtiyan

- C++ me `&` nahi, to copy double hoti hai.
- Function ke andar `a = new ...` (Java) ya `a = [...]` (Python).
- `int` boxes, to `1073741824` double hokar negative ban jaata hai.

### Edge cases jo hamare tests jaanchte hain

Ek item, barabar daam, `int` ke kinaare wale daam `1073741823` aur `1073741824`, har daam `2000000000`, aur `50000` items ki lambi lists.

### Interview follow-ups

- "Har daam ko sirf 2 se nahi, kisi bhi `k` se guna karo." `k` ko doosre parameter ki tarah bhejo: `void scaleAll(vector<long long>& a, long long k)`.
- "Purani list bhi rakho." Tab function ko `a` nahi badalna chahiye: `const vector<long long>& a` lo aur naya vector lautao.

**Reflection naye idea ko purane se jodta hai: loop wahi purana loop hai, naya idea sirf itna hai ki wo kiske boxes me likhta hai.**
