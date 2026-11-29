## Samasya

**Hume `n` counts milte hain, jinme kuch `0` hain. `moveZerosToEnd(a)` ke andar hume usi array me har `0` ko right end par bhejna hai, jabki har non-zero count apna purana kram rakhe, aur ye ek write index se karna hai.**

```text
Input                Output
8                    6 2 8 5 0 0 0 0
0 6 0 0 2 8 5 0
```

Non-zero counts `6 2 8 5` hain, isi kram me. Ye aage ki jagah bharte hain, aur chaaron zeros end par jaate hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har `0` **end** par jaata hai.
- Non-zero counts apna **purana kram** rakhte hain. Ye zaroori hai: sirf "saare zeros end par" kaafi nahi.
- Hum `a` ko **in place** badalte hain aur kuch return nahi karte. Harness `a` print karta hai.
- Lambai `n` hi rehti hai. Koi value judti ya khoti nahi; sirf zeros hilte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void moveZerosToEnd(vector<int>& a) {
    int n = a.size();
    int write = 0;
    // walk read over every box and keep the non-zero counts
    // fill the rest with zeros
}
```

Hume pata hai ki plan ke do hisse hain. Chalo pakka karte hain ki dono sahi hon.

### Array ke baare me sawaal

- Kya ye khaali ho sakta hai? **Nahi**. Kam se kam 1 slot hota hai.
- Kitna lamba ho sakta hai? **10^5 tak.**
- Kya isme ek bhi `0` na ho, aisa ho sakta hai? **Haan**. Tab kuch nahi badalta.
- Kya har value `0` ho sakti hai? **Haan**. Tab bhi kuch nahi badalta.

### Values ke baare me sawaal

- Range? **0 se 10^6 tak.** Sirf `0` khaas hai; baaki har count rakha jaata hai.
- Kya do non-zero counts barabar ho sakte hain? **Haan**. Wo bhi baaki sab ki tarah apna kram rakhte hain.

> **Note:** "Kram bachao" wo shabd hai jo tareeka tay karta hai. Iske bina kai jhatpat tricks chal jaati hain. Iske saath unme se zyaadatar toot jaati hain.

### Output ke baare me sawaal

- Ek line, `n` numbers, single spaces. Harness ise print karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
0 6 0 0 2 8 5 0   ->  6 2 8 5 0 0 0 0
```

**Kyun ye example?** Shuru me zeros, beech me, do ki line me, aur end par. Har tarah ka zero yahan hai.

```text
1 2 3 4           ->  1 2 3 4
```

**Kyun ye example?** Koi zero nahi. Sahi tareeke ko kuch bhi nahi chhedna chahiye.

```text
0 0 0 0           ->  0 0 0 0
```

**Kyun ye example?** Sirf zeros. Kuch nahi rakha jaata, isliye poora array hi poonchh hai.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- Jawab hai "non-zero counts kram se, phir zeros". To ise aise soch sakte hain ki har `0` ko **hatao** aur phir end ko bhar do.
- Jo `k`-th non-zero count milta hai, use box `k - 1` me pahunchna hai.
- Wo box kabhi us jagah ke right me nahi hota jahan count mila tha, isliye aage copy karna kabhi aisi value overwrite nahi karta jo abhi chahiye.

### Brute force

Pehla idea: do nayi lists.

```python
kept = []
zeros = []
for v in a:
    if v != 0:
        kept.append(v)
    else:
        zeros.append(v)
```

Jawab `kept + zeros` hai. Ye sahi hai aur `O(n)` hai, par isme `O(n)` extra memory lagti hai. Lesson ne hume values in place hatane ka ek tareeka diya tha: **read/write walk**.

### Optimal

`read` har box par jaata hai. `write` aage ki agli khaali jagah hai. Jab `a[read]` `0` nahi hota, hum use `a[write]` me copy karte hain aur `write` aage badhaate hain. Walk ke baad rakhe hue counts `a[0 .. write - 1]` me baithe hain, aur baaki ko hum zeros se bharte hain.

```python
def move_zeros_to_end(a):
    write = 0
    for read in range(len(a)):
        if a[read] != 0:
            a[write] = a[read]
            write += 1
    for i in range(write, len(a)):
        a[i] = 0
```

Chalo `0 6 0 0 2 8 5 0` par haath se chalate hain, index `0` se shuru karke:

- `read = 0`: `0`, chhodo.
- `read = 1`: `6`. `a[0] = 6`, `write = 1`. Ab `6 6 0 0 2 8 5 0`.
- `read = 2` aur `read = 3`: zeros, chhodo.
- `read = 4`: `2`. `a[1] = 2`, `write = 2`. Ab `6 2 0 0 2 8 5 0`.
- `read = 5`: `8`. `a[2] = 8`, `write = 3`. Ab `6 2 8 0 2 8 5 0`.
- `read = 6`: `5`. `a[3] = 5`, `write = 4`. Ab `6 2 8 5 2 8 5 0`.
- `read = 7`: `0`, chhodo.
- Boxes `4` se `7` ko `0` se bharo: `6 2 8 5 0 0 0 0`.

Mel khaata hai. `read = 6` ke baad wali line dekho: poonchh me abhi bhi `2 8 5` dikhte hain, purani copies. Isiliye fill loop zaroori hai.

Ek galat raasta jo dekhna chahiye: "Jab bhi `0` dikhe, use aakhri box se swap kar do." Chalo aazmaate hain. Zeros end par pahunch jaate hain, par hume `5 6 8 2 0 0 0 0` milta hai. **Lekin ye galat jawab hai!** `5` peeche se kood kar aage aa gaya. **Seekh: door ke box se swap kram tod deta hai. Kram bachana ho to write index ke saath aage copy karo.** Aur agar pehle loop ke baad ruk jaayein, to `6 2 8 5 2 8 5 0` print hota hai: purani copies reh jaati hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `write` `0` se shuru hota hai? Haan.
- Kya `write` sirf tab badhta hai jab hum koi value rakhte hain? Haan.
- Kya fill `write` se shuru hota hai, `write + 1` se nahi? Haan.
- Koi zero na ho to kya `write` `n` par khatam hota hai, taaki fill kuch na kare? Haan.
- Sirf zeros hon to kya `write` `0` hi rehta hai, taaki fill sab kuch dhak le? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: rakhe hue counts aage khisakte hain, phir poonchh zeros ban jaati hai.

[[visual:move-zeros-dry-run]]

### Time complexity kya hai?

Pehla loop har box ek baar padhta hai; doosra har poonchh wala box ek baar likhta hai. To time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: bas `read`, `write` aur `i`. Brute force ko `O(n)` chahiye tha.

### Dilchasp observations

- Hamesha `write ≤ read` rehta hai, isliye hum kabhi aisa box overwrite nahi karte jo abhi padha nahi.
- Pehle loop ke baad `write` non-zero counts ki ginti hai. Yahi lesson ki remove trick ka "naya size" hai.
- Copy ki jagah `a[read]` ko `a[write]` se swap karna bhi kram bachaata hai, aur tab fill ki zaroorat nahi. Haath se aazmao.

### Aam galtiyan

- Har zero ko aakhri box se swap karna: baaki ka kram badal jaata hai.
- Fill loop bhoolna, jisse poonchh me purani values reh jaati hain.
- Fill ko `write + 1` se shuru karna, jisse ek purani value bach jaati hai.
- `write` ko har box par badhaana, sirf rakhe hue boxes par nahi.

### Edge cases jo hamare tests jaanchte hain

Koi zero nahi, sirf zeros, saare zeros pehle, saare zeros pehle se aakhir me, zeros aur counts baari-baari, barabar counts, aur bahut zeros wale `10^5` boxes ke arrays.

### Interview follow-ups

- "`v` ke barabar har value hatao aur naya size return karo." Wahi pehla loop, `!= v` ke saath.
- "Even numbers pehle rakho, kram bachaate hue." Wahi walk; test `a[read] % 2 == 0` hai, aur odd numbers ke liye doosra pass ya copy chahiye.

**Reflection naye idea ko purane se jodta hai: zeros khiskana read/write walk se unhe hatana hai, aur phir unhe end par wapas likh dena.**
