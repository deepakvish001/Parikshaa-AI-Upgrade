## Samasya

**Hume `n` house numbers ka ek route aur ek cancel hua house `x` milta hai. Hume usi array ke andar har `x` hatana hai, baaki values ko unke purane kram me rakhna hai, aur ek function `removeAll(a, x)` se nayi lambai return karni hai.**

```text
Input                    Output
9 4                      5
4 12 4 4 7 30 4 9 15     12 7 30 9 15
```

House `4` chaar baar aata hai, beech me do baar lagaatar. Chaaron hatte hain. Baaki paanch ghar usi kram me aage aa kar jud jaate hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, return value ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` values ka ek array `a` aur ek number `x` milta hai.
- Hum `a` ko **in place** badalte hain. Koi doosra array nahi.
- Bachi values ko apna **purana kram** rakhna hai. Hum `x` ko bas aakhri box se swap nahi kar sakte.
- Function **nayi lambai return karta hai**. Harness wo number print karta hai aur phir sirf utne hi boxes. Unke baad ke boxes me kya pada hai, usse farak nahi padta, isliye unhe saaf karne ki zaroorat nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int removeAll(vector<int>& a, int x) {
    int write = 0;
    // walk over a, keep what is not x
    return write;
}
```

Loop abhi nahi pata, par input, output aur ye ki ek number wapas aata hai, ye pata hai.

### Array ke baare me sawaal

- Kya route khaali ho sakta hai? **Nahi**. `n` kam se kam 1 hai.
- Kitna lamba ho sakta hai? **10^5 tak**.
- Kya `x` kai baar lagaatar aa sakta hai? **Haan**. Ye bahut zaroori hai.
- Kya `x` gayab ho sakta hai? **Haan**. Tab kuch nahi badalta.

### Values ke baare me sawaal

- Value kitni badi hai? **1 se 10^6 tak.** `int` kaafi hai; hum sirf compare aur copy karte hain.

### Output ke baare me sawaal

- Agar har box `x` ho to? **0 aur ek khaali line print karo.** Agar hum 0 return karein, to khaali line harness sambhal leta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
x = 4:  4 12 4 4 7 30 4 9 15  ->  12 7 30 9 15   (length 5)
```

**Kyun ye example?** Isme `x` shuru me hai, beech me hai, aur do `x` lagaatar hain. Har `x` ke dono taraf bachne wali values bhi hain.

```text
x = 9:  1 2 3 4 5  ->  1 2 3 4 5   (length 5)
```

**Kyun ye example?** `x` hai hi nahi. Hamare code ko kuch bhi khona ya hilana nahi chahiye.

```text
x = 7:  7 7 7 7 7  ->  (empty)   (length 0)
```

**Kyun ye example?** Sab kuch hat jaata hai. Nayi lambai 0 hai, aur line 2 khaali hai.

Hum pehla example haath se chalayenge. Nau boxes dimaag me rakhne ke liye kaafi kam hain, aur isme do `4` wala mushkil hissa bhi hai.

Kuch observations:

- Bachi values aage ek saath jud jaati hain: pehli bachi value box `0` me, doosri box `1` me, aur aise hi aage.
- Bachi value kabhi right nahi jaati. Wo utne box left jaati hai jitne `x` usse pehle mile.
- To har kadam par hume sirf ek baat jaanni hai: **agli bachi value kis box me jaayegi**.

### Brute force

Pehla idea: bachi values ek doosri list me ikattha karo, phir unhe wapas copy karo.

```python
kept = []
for v in a:
    if v != x:
        kept.append(v)
for j in range(len(kept)):
    a[j] = kept[j]
return len(kept)
```

Ye sahi hai aur `O(n)` hai. Par isme `n` values tak ki doosri list chahiye: Sunil ki notebook ka doosra page. Chalo usi page par karte hain.

Delete wale lesson se ek lalach wala idea bhi hai: ek `x` dhoondho, uske baad sab kuch ek box left shift karo, aur aage badho. Wahi agle hisse ka galat raasta hai.

### Optimal

Hum usi array par ek **read index** aur ek **write index** lete hain. `read` har box dekhta hai. `write` `0` se shuru hota hai aur hamesha us box ko dikhata hai jahan agli bachi value jaayegi.

```python
def remove_all(a, x):
    write = 0
    for read in range(len(a)):
        if a[read] != x:
            a[write] = a[read]
            write += 1
    return write
```

Chalo `4 12 4 4 7 30 4 9 15` par `x = 4` ke saath haath se chalate hain, index `0` se shuru karke:

- `read = 0`: `a[0] = 4`, chhodo. `write = 0`.
- `read = 1`: `a[1] = 12`, rakho. `a[0] = 12`, `write = 1`.
- `read = 2` aur `read = 3`: dono `4`, chhodo.
- `read = 4`: `7`, rakho. `a[1] = 7`, `write = 2`.
- `read = 5`: `30`, rakho. `a[2] = 30`, `write = 3`.
- `read = 6`: `4`, chhodo.
- `read = 7`: `9`, rakho. `a[3] = 9`, `write = 4`.
- `read = 8`: `15`, rakho. `a[4] = 15`, `write = 5`.

Hum `5` return karte hain. Pehle paanch boxes `12 7 30 9 15` hain. Sahi.

Kya `a` me likhna safe hai jab hum use abhi padh bhi rahe hain? Haan: `write` kabhi `read` se bada nahi hota, isliye hum sirf wahi box overwrite karte hain jise `read` paar kar chuka hai.

Ek galat raasta jo dekhna chahiye: "Har `x` dhoondho, baaki ko left shift karke use delete karo, `for (i = 0; i < size; i++)` ke andar." Chalo `2 2 5` par `x = 2` ke saath aazmaate hain. `i = 0` par `2` milta hai, shift karte hain, aur `2 5` milta hai, `size = 2`. Ab loop `i++` karta hai, to `i = 1` aur hum `5` dekhte hain. Doosra `2`, jo box `0` me khisak aaya tha, kabhi jaancha hi nahi gaya. Hum `2 5` print karte hain. **Seekh: shift ke baad agli value box `i` me hoti hai. Agar loop phir bhi `i` badha de, to wo use phaand jaata hai.** Python ke `for v in a: a.remove(v)` me bhi yahi dikkat hai. Write index kuch shift nahi karta, isliye kabhi kuch nahi chhootta.

Doosri galti return value me hai. Agar sahi compact karke bhi `n` return karein, to harness purani lambai aur saare `n` boxes print karta hai, peeche ki baasi values ke saath.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `write` `0` se shuru hota hai? Haan.
- Kya `write` **sirf** tab badhta hai jab hum value rakhte hain? Haan.
- Kya `read` har box dekhta hai, `0` se `n - 1` tak? Haan.
- Kya hum `write` return karte hain, `n` nahi? Haan.
- Agar koi `x` na ho, to kya har value apne upar hi copy hoti hai? Haan, aur usme koi nuksaan nahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain, ek-ek bachi value karke.

[[visual:remove-all-dry-run]]

### Time complexity kya hai?

`read` har box ek baar dekhta hai aur har kadam zyada se zyada ek copy karta hai, isliye time complexity `O(n)` hai. Shift karke delete wala idea bahut saare `x` hon to `O(n^2)` ho jaata hai, kyunki har delete poori poonch hilaata hai.

### Space complexity kya hai?

`O(1)` extra: do indexes. Brute force ko doosri list ke liye `O(n)` chahiye tha.

### Dilchasp observations

- `write` ab tak mili bachi values ko ginta hai. Isiliye wahi jawab bhi hai.
- Har kadam par `write <= read` hai, isliye likhne se koi aisi value nahi mitti jo abhi chahiye.
- `write` se `n - 1` tak ke boxes me abhi bhi purani values hain. Ye theek hai: lambai caller ko batati hai ki asli data kahan khatam hota hai.

### Aam galtiyan

- Aise `for` loop me shift karna jo `i++` bhi karta hai: do `x` lagaatar hon to ek reh jaata hai.
- Python list se hatana jab `for` loop usi par chal raha ho: wahi chhootna.
- Purani lambai return karna.
- Har box par `write` badhana, value rahe ya na rahe: tab kuch nahi hatta.

### Edge cases jo hamare tests jaanchte hain

Ek box wala route (rakha ya hataya), `x` gayab, har box `x`, do se chaar `x` ki lagaatar line, dono sire par `x`, `x` aur koi doosri value baari-baari, aur `10^5` boxes wale routes.

### Interview follow-ups

- "Har zero ko hatane ki jagah aakhir me bhejo." Non-zeros ko isi tarah compact karo, phir boxes `write` se `n - 1` tak `0` bhar do.
- "Sorted array se duplicates hatao." Wahi do indexes; value tab rakho jab wo aakhri rakhi value se alag ho.

**Reflection naye idea ko purane se jodta hai: write index bachi values ka counter hai, aur counter ek address bhi hai.**
