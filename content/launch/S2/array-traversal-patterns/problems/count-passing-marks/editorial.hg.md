## Samasya

**Hume `t` batches milte hain. Har ek ke liye marks aur ek pass mark `p` milta hai, aur function `countPassing(a, p)` ko lautana hai ki kitne marks kam se kam `p` hain. Har batch alag se gina jaata hai.**

```text
Input                  Output
2                      4
6 40                   2
55 40 32 78 39 90
4 33
33 10 100 32
```

Batch 1 me `55`, `40`, `78` aur `90` `40` tak pahunchte hain, to `4`. Batch 2 me `33` aur `100` `33` tak pahunchte hain, to `2`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya pass mark ke barabar mark pass hai?" ek shabd ke jawab wala sawaal hai jo code ka ek character badal deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Input me **kai test cases** hain. Har ek ek batch hai jiska apna `n`, apna `p` aur apne marks hain.
- Ek batch ke liye hume **ek ginti lautani hai**: kitne marks **kam se kam** `p` hain.
- **Barabar pass hai.** Theek `p` wala mark pass hai, isliye test `>=` hai.
- **Har batch 0 se shuru hota hai.** Batch 1 ki ginti ka batch 2 se koi lena-dena nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int countPassing(const vector<int>& a, int p) {
    int count = 0;
    // add 1 for every mark that passes
    return count;
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek batch ke marks aur uska `p`), bahar kya aata hai (ek ginti), aur `count` function ke andar naya banta hai.

### Test cases ke baare me sawaal

- Kitne batches? **10^4 tak.**
- Kul kitne marks? **10^5 tak**, saare batches milakar.
- Kya batch khaali ho sakta hai? **Nahi**. Kam se kam 1 student.

### Marks aur p ke baare me sawaal

- Mark ki range? **0 se 100.**
- `p` ki range? **0 se 100.** `p = 0` par sab pass; `p = 100` par sirf poore marks pass.
- Kya barabar pass hai? **Haan**.

> **Note:** `n` ka jod zyada se zyada `10^5` hai, isliye har batch par ek walk tez hai. "Saare test cases ka jod" jaise constraints kul kaam batate hain, ek case ka nahi.

### Output ke baare me sawaal

- Har batch ki ek line, input ke kram me. Jawab `0` ho sakta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
p = 40:  55 40 32 78 39 90   ->  4
```

**Kyun ye example?** Ek normal batch jisme ek mark theek `40` par hai aur ek usse zara neeche `39` par. Ye `>=` ka niyam dono taraf se jaanchta hai.

```text
p = 50:  50 50 49 51 0       ->  3
```

**Kyun ye example?** Do marks theek pass mark par baithe hain. `>` ke saath hume `3` ki jagah `1` milta.

```text
p = 60:  70 80   (three batches like this)   ->  2, 2, 2
```

**Kyun ye example?** Wahi batch teen baar aaye to teen baar wahi jawab aana chahiye. Agar count reset nahi hua, to hume `2, 4, 6` dikhega.

Haath se chalane ke liye hum pehla sample lenge: do batches, to counter ka phir se shuru hona bhi dikhega.

Kuch observations:

- Ginti **1s ka jod** hai: `0` se shuru karo, har us box ke liye `1` jodo jo test pass kare.
- Har mark dekhna padega, isliye ek batch `O(n)` ka hai.
- Test ek line hai, `a[i] >= p`. Baaki sab lesson ka counting pattern hai.

### Brute force

Seedha idea: pass hue marks ek nayi list me jama karo aur print karo ki wo kitni lambi hai.

```python
passed = [m for m in marks if m >= p]
print(len(passed))
```

Ye sahi hai. Par ye sirf ginne ke liye poori list banata hai, isliye `O(n)` extra memory leta hai. Hume sirf number chahiye.

### Optimal

Hum **counting pattern** lete hain: ek counter jo `0` se shuru ho, aur test pass ho to `+1`.

```python
def count_passing(a, p):
    count = 0
    for i in range(len(a)):
        if a[i] >= p:
            count += 1
    return count
```

`count` ek **local variable** hai. Ye har baar function bulane par naya banta hai, isliye har batch apne aap `0` se shuru hota hai. Chalo batch 1, `55 40 32 78 39 90` aur `p = 40`, par haath se chalate hain, index 0 se:

- `i = 0`: `55 >= 40`, to `count = 1`.
- `i = 1`: `40 >= 40`, to `count = 2`. Ye barabar wala case hai.
- `i = 2`: `32 >= 40`? Nahi.
- `i = 3`: `78 >= 40`, to `count = 3`.
- `i = 4`: `39 >= 40`? Nahi.
- `i = 5`: `90 >= 40`, to `count = 4`. `4` lautao.

Batch 2 ek naya call hai, isliye `count` phir `0` se shuru hota hai: `33 >= 33` se `1`, `10` aur `32` fail, `100` se `2`. `2` lautao.

Ek galat raasta jo dekhna chahiye: hum `a[i] > p` likhte hain. Batch 1 me mark `40` ab nahi ginta, aur hum `3` print karte hain. **Seekh: "kam se kam" ko `>=` padho aur "se zyada" ko `>`, aur theek line par baithi value se test karo.**

Doosra galat raasta: hum counter bahar rakhte hain, global ya test-case loop se pehle, kyunki "counter to wahi hai". Tab batch 2 `4` se shuru hota hai aur `6` print karta hai. **Seekh: counter utni hi der jeeta hai jitni der wo cheez jise wo ginta hai. Ek batch, ek counter.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `count` function ke andar declare hai, taaki har call me `0` se shuru ho? Haan.
- Kya test `>=` hai? Haan.
- Kya loop `0` se `n - 1` tak har box par jaata hai? Haan.
- Kya harness har test case ke liye function ek baar bulata hai aur har jawab apni line me print karta hai? Haan, wo hissa diya hua hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam do chhote niyamon me tha: barabar pass hai, aur har batch 0 se shuru hota hai.

## Jaancho aur seekho

Chalo code ko pehle sample par kadam-kadam dekhte hain: har pass hua mark ek jodta hai, aur doosra batch phir shuru hota hai.

[[visual:count-passing-dry-run]]

### Time complexity kya hai?

Har batch ek walk hai, isliye ek batch `O(n)` ka hai. Saare test cases par Time complexity `O(sum of n)` hai, jo zyada se zyada `10^5` kadam hai.

### Space complexity kya hai?

Marks ke alawa `O(1)` extra: ek counter.

### Dilchasp observations

- Ginti 1s ka jod hai. Yahi shakal even, negative, ya kisi range ki values ginti hai: sirf `if` badalta hai.
- Variable kahan declare hota hai, ye tay karta hai ki wo kitni der jeeta hai. Local counter muft me khud reset ho jaata hai.
- `p = 0` aur `p = 100` do aakhri lines hain: sab pass, ya sirf poore marks pass.

### Aam galtiyan

- `>=` ki jagah `>`, jo har us student ko fail karta hai jiske theek `p` aaye.
- Test-case loop ke bahar counter jo kabhi reset nahi hota.
- Saare batches ke marks ek hi array me padhna aur uske galat hisse par ginna.

### Hamare tests kaunse edge cases jaanchte hain

`p` ke dono taraf ek student, har mark `p` ke barabar, `p = 0` aur `p = 100`, ek batch jisme koi pass nahi, wahi batch dohraya hua, `10000` chhote batches, aur `100000` marks ka ek batch.

### Interview follow-ups

- "Ye bhi print karo ki kitne fail hue." Wo `n - count` hai, doosre walk ki zaroorat nahi.
- "Do marks `lo` aur `hi` ke beech ke students gino." Test ko `a[i] >= lo && a[i] <= hi` kar do.

**Reflection se seekh purane idea se judti hai: ginti 1s wala sum pattern hai, aur naya local counter hi test cases ko alag rakhta hai.**
