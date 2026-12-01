## Samasya

**Hume floor numbers ki ek list milti hai, aur unme se kuch negative hain. Ek naya array lautana hai jisme pehle har even floor ho aur unke baad har odd floor, aur har hissa requests ka kram rakhe. Iske liye function `evensFirst(a)` likhna hai.**

```text
Input                Output
7                    -4 0 8 2 3 7 -5
3 -4 7 0 -5 8 2
```

Even floors `-4 0 8 2` pehle aate hain, usi kram me jisme wo aaye. Phir odd floors `3 7 -5`, wo bhi apne kram me.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Do chhote sawaal is samasya ko tay karte hain: "kya value negative ho sakti hai?" aur "kya kram bachana hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **floor numbers** milte hain, usi kram me jisme requests aayin.
- Jawab ke **do hisse** hain: har even number, phir har odd number.
- Har hisse ke andar **purana kram rehta hai**. Yahi hissa aasani se toot jaata hai.
- Hum **naya array lautate hain**. Statement isse allow karta hai, isliye in place kaam karna zaroori nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> evensFirst(const vector<int>& a) {
    int n = a.size();
    vector<int> b(n);
    int j = 0;
    // copy the even values into b, then the odd values
    return b;
}
```

Loops abhi nahi pata. Par ye pata hai ki andar kya aata hai (`a`, jise hum sirf padhte hain, isliye `const&`), bahar kya jaata hai (size `n` ka naya array `b`), aur ye ki `j` `b` ka agla khaali box hoga.

### Floors ke baare me sawaal

- Kya floor negative ho sakta hai? **Haan**, `-1000` tak.
- Kya zero ho sakta hai? **Haan**, aur `0` even hai.
- Kya do requests ka floor same ho sakta hai? **Haan**. Dono print hote hain.
- Kitni requests? **1 se 10^5 tak.**

> **Note:** "Kya `-5` odd hai?" Haan. Par C++, Java aur JavaScript me `-5 % 2` ka jawab `-1` hai, `1` nahi. Python me ye `1` hai. Isliye `x % 2 == 1` jaisa test Python me chalta hai aur baaki bhashaon me chupchaap fail hota hai.

### Output ke baare me sawaal

- Ek line, `n` numbers, single spaces. Kuch joda ya hataya nahi jaata, sirf kram badalta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3 -4 7 0 -5 8 2   ->  -4 0 8 2 3 7 -5
```

**Kyun ye example?** Isme positive, negative aur zero, even aur odd sab mile hue hain. Isme ek negative odd floor `-5` hai, jo `% 2 == 1` wali galti pakadta hai. Haath se chalane ke liye hum isi ko lenge.

```text
-3 5 -1   ->  -3 5 -1
```

**Kyun ye example?** Ek bhi even floor nahi hai. Pehla hissa khaali hai, aur line badalni nahi chahiye.

```text
1 3 2   ->  2 1 3
```

**Kyun ye example?** Ye chhota hai, par in place swap wale idea ko tod deta hai: `2` ko swap karke aage laane se `2 3 1` milta hai, aur odd floors `1 3` ki jagah `3 1` nikalte hain.

Kuch observations:

- Har value theek ek hisse me jaati hai, isliye jawab me `n` values hain.
- Even hissa bas even values hain, **left se right padhi hui**. Odd hissa bhi waisa hi hai, odd values ke saath.
- To `a` par left se right do passes seedhe jawab de dete hain.

### Brute force

Sabse seedha idea: do lists banao, ek even values ki aur ek odd values ki, aur dono jod do.

```python
evens = [x for x in a if x % 2 == 0]
odds = [x for x in a if x % 2 != 0]
answer = evens + odds
```

Ye sahi hai. Ye pehle se `O(n)` hai, par jawab se pehle do extra lists banata hai, aur C++ ya Java me iska matlab teen arrays. Hum jawab ko seedha bhar sakte hain.

### Optimal

Hum ek naya array `b` ek index `j` ke saath bharte hain. Pehla pass even values copy karta hai, doosra pass odd values unke baad.

```python
def evens_first(a):
    n = len(a)
    b = [0] * n
    j = 0
    for x in a:
        if x % 2 == 0:
            b[j] = x
            j += 1
    for x in a:
        if x % 2 != 0:
            b[j] = x
            j += 1
    return b
```

Chalo `3 -4 7 0 -5 8 2` par haath se chalate hain, index `0` se shuru karke:

- Pass 1: `3` odd hai, chhod do. `-4` even hai: `b[0] = -4`. `7` chhod do. `0` even hai: `b[1] = 0`. `-5` chhod do. `8`: `b[2] = 8`. `2`: `b[3] = 2`. Ab `j = 4`.
- Pass 2: `3` odd hai: `b[4] = 3`. `-4` chhod do. `7`: `b[5] = 7`. `0` chhod do. `-5`: `-5 % 2` `0` nahi hai, isliye `b[6] = -5`. `8` aur `2` chhod do.

Jawab `-4 0 8 2 3 7 -5` hai, aur `j = 7 = n`, yaani har box bhar gaya.

Ek galat raasta jo dekhna chahiye: lesson me write index ke saath in place loop dikha tha, isliye har even value ko swap karke aage laane ka mann karta hai. Isse even values kram me rehti hain, par har swap ek odd value ko even wale ki jagah phenk deta hai, to odd hissa ulta-pulta nikalta hai: hamare example par ye `-4 0 8 2 -5 7 3` deta hai. Doosri galti hai odd ko `x % 2 == 1` se jaanchna: C++ me ye `-5` ko poori tarah chhod deta hai. **Seekh: jab har hisse ke andar kram bachana ho, to do passes me copy karo; aur odd ko `x % 2 != 0` se jaancho, jo har bhasha me negative numbers ke liye sahi hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya **har** copy ke baad `j` badhta hai, dono passes me? Haan.
- Kya odd ka test `x % 2 != 0` hai? Haan.
- Aakhir me kya `j` `n` ke barabar hai? Haan, har value ya to even hai ya odd.
- Kya hum `a` ko waisa hi chhodte hain? Haan, hum use sirf padhte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: kaunsi value copy hoti hai aur `b` ke kis box me.

[[visual:evens-odds-dry-run]]

### Time complexity kya hai?

`n` values par do passes, har kadam ek test aur zyada se zyada ek copy, isliye time complexity `O(n)` hai.

### Space complexity kya hai?

Naye array `b` ke liye `O(n)` extra. Statement naya array allow karta hai, aur is tarah kram bachana aasan hai.

### Dilchasp observations

- Kram bachakar baantne ko **stable** split kehte hain. Swap wala idea tez aur in place hai, par stable nahi.
- `x % 2 != 0` aur `x % 2 == 0` milkar har integer ko dhak lete hain, isliye koi value kho nahi sakti.
- Yahi do-pass idea kisi bhi niyam ke liye chalta hai: "chhote pehle, bade baad me", "vowels pehle, consonants baad me".

### Aam galtiyan

- Odd ke liye `x % 2 == 1`, jo Python ke bahar negative odd values par fail hota hai.
- In place swap karna, jo odd values ka kram badal deta hai.
- Doosre pass me `j++` bhool jaana, jisse har odd value ek hi box me girti hai.

### Edge cases jo hamare tests jaanchte hain

Sirf even floors, sirf odd floors, sirf negative odd floors, zeros, baari-baari aane wale floors, sabse neeche aur sabse upar ke floors `-1000` aur `1000`, aur `100000` requests.

### Interview follow-ups

- "Kya ise in place karke kram bacha sakte ho?" Seedhe swaps se nahi; extra jagah ya kahin zyada dheema shifting tareeka lagega.
- "Sirf evens pehle aane chahiye, kram se fark nahi padta." Tab write index ke saath in place swap theek hai aur `O(1)` extra leta hai.

**Reflection naye idea ko purane se jodta hai: jab kram maayne rakhta hai to naye array me copy surakshit chunav hai, aur jab memory maayne rakhti hai to in place.**
