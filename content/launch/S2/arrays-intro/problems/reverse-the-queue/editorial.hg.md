## Samasya

**Hume ek queue ke token numbers aage se peeche ke kram me milte hain. Hume ek naya array lautana hai jisme wahi numbers peeche se aage ke kram me hon, aur iske liye function `reverseQueue(a)` ke andar ek reverse loop chalana hai.**

```text
Input                Output
6                    5 41 8 27 3 14
14 3 27 8 41 5
```

Sabse peeche wale insaan ke paas `5` hai, isliye `5` pehle aata hai. Sabse aage wale ke paas `14` hai, isliye `14` sabse aakhir me aata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai, yaani **logon ki ginti**, aur phir `n` **token numbers**, aage se peeche tak.
- Hume usi size `n` ka **naya array lautana hai**. Function ke andar print nahi karna; print harness karta hai.
- Naye array me **wahi numbers ulte kram me** hote hain. Na kuch judta hai, na kuch hat'ta hai.
- Dohraye hue numbers rehte hain. Agar do logon ke paas `52` hai, to jawab me `52` do baar aayega.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> reverseQueue(const vector<int>& a) {
    int n = a.size();
    vector<int> r(n);
    // fill r: the last token first, the first token last
    return r;
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array `a`), bahar kya aata hai (size `n` ka naya array `r`), aur `r` shuru me zeros se bhara hota hai.

### Queue ke baare me sawaal

- Kya queue khaali ho sakti hai? **Nahi**. Kam se kam 1 insaan hota hai.
- Kitni lambi ho sakti hai? **10^5 logon tak.**
- Kya do tokens barabar ho sakte hain? **Haan**.
- Kya queue sorted hai? **Nahi**. Koi bhi kram ho sakta hai.

### Tokens ke baare me sawaal

- Token kitna bada hai? **1 se 10^6 tak.** 32-bit `int` kaafi hai, kyunki hum sirf numbers copy karte hain, jodte nahi.
- Kya token 0 ho sakta hai? **Nahi**. Ye hamari madad karta hai: jawab me `0` ka matlab hamesha ek aisa box hai jise bharna bhool gaye.

> **Note:** "Kya value zero ho sakti hai?" chhota sawaal lagta hai. Yahan iska jawab hume ek muft alarm deta hai: naya array poora zeros se shuru hota hai, to jo bhi `0` print ho, wo bug hai.

### Output ke baare me sawaal

- Ek line, `n` numbers, single spaces, aakhir me koi space nahi. Ye kaam harness hamare liye karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
14 3 27 8 41 5   ->  5 41 8 27 3 14
```

**Kyun ye example?** Ye chhe alag numbers ki ek normal queue hai, kisi kram me nahi. Har jagah aankh se jaanch sakte hain.

```text
7                ->  7
```

**Kyun ye example?** Sirf ek insaan. Aage aur peeche wala ek hi hai, isliye jawab input jaisa hi hai. Galat stop condition wala loop yahan kuch kaam ka print nahi karta.

```text
5 5 5            ->  5 5 5
```

**Kyun ye example?** Har token barabar hai. Output input jaisa dikhta hai, isliye kram nahi dikhta. Par ye phir bhi dikhta hai ki har box bhara ya nahi.

Haath se chalane ke liye hum pehla example lenge. Isme chhe log hain, pattern dekhne ke liye kaafi, aur dimaag me rakhne ke liye chhota.

Kuch observations:

- Jawab ka box `0` array `a` ka **aakhri** box paata hai, yaani `a[n - 1]`.
- Jawab ka aakhri box, box `n - 1`, `a` ka **box `0`** paata hai.
- To hum `a` ko peeche se padhte hain aur `r` ko aage se likhte hain. Do indexes ulti dishaon me chalte hain.

### Brute force

Sabse seedha idea: ek counter aakhri insaan ke number `n` se shuru karo aur `1` tak neeche aao. Insaan number `pos` box `pos - 1` me baitha hai.

```python
pos = n
while pos >= 1:
    picked.append(tokens[pos - 1])
    pos -= 1
```

Ye sahi hai. Par ye ginti ke do tareeke mila deta hai, story ke numbers `1..n` aur boxes `0..n - 1`, aur har `- 1` par fisalne ka mauka hai. Chalo shuru se hi boxes me ginte hain.

### Optimal

Hum lesson wala **reverse loop** lete hain: `i` aakhri box `n - 1` se shuru hota hai aur pehle box `0` tak neeche jaata hai. Doosra index `j` `0` se shuru hota hai aur har kadam par ek badhta hai. Har kadam ek token copy karta hai: `r[j] = a[i]`.

```python
def reverse_queue(a):
    n = len(a)
    r = [0] * n
    j = 0
    for i in range(n - 1, -1, -1):
        r[j] = a[i]
        j += 1
    return r
```

C++ aur Java me loop `for (int i = n - 1; i >= 0; i--)` hai. Chalo `14 3 27 8 41 5` par haath se chalate hain, jahan `n = 6`, pehle kadam se shuru karke:

- `i = 5`, `j = 0`: `r[0] = a[5] = 5`.
- `i = 4`, `j = 1`: `r[1] = a[4] = 41`.
- `i = 3`, `j = 2`: `r[2] = a[3] = 8`.
- `i = 2`, `j = 3`: `r[3] = a[2] = 27`.
- `i = 1`, `j = 4`: `r[4] = a[1] = 3`.
- `i = 0`, `j = 5`: `r[5] = a[0] = 14`. Ab `i` `-1` ban jaata hai, aur `i >= 0` false hai, to loop ruk jaata hai.

Jawab `5 41 8 27 3 14` hai. Dhyan do ki `i + j` hamesha `5` hai, yaani `n - 1`. To hum `j` ke bina `r[n - 1 - i] = a[i]` bhi likh sakte the.

Ek galat raasta jo dekhna chahiye: bahut log stop condition `i > 0` likhte hain. Hamare example par loop `i = 1` ke baad ruk jaata hai, to `a[0] = 14` kabhi copy nahi hota aur `r[5]` `0` hi reh jaata hai. Output `5 41 8 27 3 0` ban jaata hai. Doosri galti hai `i = n` se shuru karna: size `6` ke array me box `6` hota hi nahi. **Seekh: reverse loop `n - 1` se shuru hota hai aur tab tak chalta hai jab tak `i >= 0`. Har loop ke dono sire haath se jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `i` `n - 1` se shuru hota hai, `n` se nahi? Haan.
- Kya loop `i >= 0` tak chalta hai, taaki box `0` copy ho? Haan.
- Kya `j` **har** kadam par ek badhta hai? Haan, copy ke turant baad.
- Kya hum naya array `r` lautate hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `a` ka kaunsa box padha gaya aur `r` ka kaunsa box bhara gaya.

[[visual:reverse-queue-dry-run]]

### Time complexity kya hai?

Loop har insaan ke liye ek baar chalta hai aur har kadam ek copy hai, to time complexity `O(n)` hai. Padhna aur print karna bhi `O(n)` hai.

### Space complexity kya hai?

Naye array `r` ke liye `O(n)` extra. Sawaal naya array hi maangta hai, isliye yahan isse behtar nahi ho sakta.

### Dilchasp observations

- Do indexes ek hi loop me ulti dishaon me chal sakte hain. `i` neeche jaata hai, `j` upar, aur `i + j` hamesha `n - 1` rehta hai.
- Naye array ke zeros alarm ka kaam karte hain. Output me `0` us box ki taraf ishaara karta hai jo kabhi bhara nahi gaya.
- Humne `a` ko khud ulta nahi kiya. Input ko waise hi chhoda aur ek naya array banaya.

### Aam galtiyan

- `i > 0` par rukna, jisse pehla insaan chhoot jaata hai.
- `i = n` se shuru karna, jo aisa box padhta hai jo hai hi nahi. Java `ArrayIndexOutOfBoundsException` ke saath ruk jaata hai; C++ chupchap kachra padhta hai.
- **Har** `i` ke liye `a[i]` ko `a[n - 1 - i]` se swap karna. Loop ka doosra aadha har jodi ko wapas swap kar deta hai, aur queue bina badle bahar aati hai.

### Edge cases jo hamare tests jaanchte hain

1 insaan ki queue, 2 log, har token barabar, aisi queue jo dono taraf se ek jaisi padhi jaaye, sabse bada token `1000000`, aur `100000` logon ki lambi queues.

### Interview follow-ups

- "Kya bina naye array ke, usi array ko ulta kar sakte ho?" `a[i]` ko `a[n - 1 - i]` se swap karo, par sirf tab tak jab tak `i < n - 1 - i`, yaani pehle aadhe hisse me.
- "Sirf aakhri `k` log, peeche se aage, print karo." Wahi reverse loop, `k` kadam ke baad roko.

**Reflection naye idea ko purane se jodta hai: reverse loop wahi normal loop hai jo doosre sire se padha gaya, aur dono siron ko ek jaisi savdhaani chahiye.**
