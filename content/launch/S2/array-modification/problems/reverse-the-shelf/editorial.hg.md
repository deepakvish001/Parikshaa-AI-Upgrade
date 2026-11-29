## Samasya

**Har shelf ke liye hume uske boxes ki prices left se right milti hain. Hume usi array ke andar kram ulta karna hai, bina doosre array ke, ek function `reverseShelf(a)` se jo dono ends se andar ki taraf boxes ki jodiyan swap karta hai.**

```text
Input                Output
2                    9 11 25 7 18 4
6                    1 8 50 3 3
4 18 7 25 11 9
5
3 3 50 8 1
```

Pehli shelf par `4` aur `9` jagah badalte hain, phir `18` aur `11`, phir `7` aur `25`. Doosri shelf par beech wala box `50` kabhi nahi hilta.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` shelves milti hain. Har shelf `n` prices ka ek array `a` hai.
- Hume `a` ko **in place** badalna hai. Function kuch return nahi karta; call ke baad harness `a` print karta hai.
- Doosra array banana mana hai. Kavya ke paas **sirf ek shelf** aur do haath hain.
- Dohrayi hui prices rehti hain. Agar do boxes ki price `3` hai, to jawab me `3` do baar aayega.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void reverseShelf(vector<int>& a) {
    int left = 0;
    int right = (int)a.size() - 1;
    // swap pairs from the ends inwards
}
```

Yahan `&` zaroori hai. Iska matlab `a` main ka apna vector hai, copy nahi, isliye hum jo bhi badlav karte hain wahi main print karta hai.

### Shelf ke baare me sawaal

- Kya shelf khaali ho sakti hai? **Nahi**. Kam se kam 1 box hota hai.
- Kul kitne boxes? **10^5 tak**, saari shelves mila kar.
- Kya do prices barabar ho sakti hain? **Haan**.
- Kya shelf sorted hai? **Nahi**. Koi bhi kram ho sakta hai.

### Prices ke baare me sawaal

- Price kitni badi hai? **1 se 10^6 tak.** 32-bit `int` kaafi hai, kyunki hum sirf numbers hilaate hain, jodte nahi.

### Output ke baare me sawaal

- Har shelf ki ek line, single spaces, aakhir me koi space nahi. Ye kaam harness hamare liye karta hai.

> **Note:** Contests me ek input me kai test cases hona aam baat hai. Hamara function ek shelf sambhalta hai; `main` ka loop use `t` baar bulata hai. Dono kaam alag rakho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4 18 7 25 11 9   ->  9 11 25 7 18 4
```

**Kyun ye example?** Chhe alag prices, kisi kram me nahi, aur lambai even hai. Har jagah aankh se jaanch sakte hain.

```text
3 3 50 8 1       ->  1 8 50 3 3
```

**Kyun ye example?** Lambai odd hai. Beech wale box `50` ka koi saathi nahi, to dikhega ki hamara loop use chhodta hai ya nahi. Isme ek dohrayi hui price bhi hai.

```text
42               ->  42
```

**Kyun ye example?** Ek box. Swap karne ko kuch nahi, isliye loop bilkul nahi chalna chahiye.

Haath se chalane ke liye hum pehla example lenge. Chhe boxes pattern dekhne ke liye kaafi hain, aur dimaag me rakhne ke liye kam.

Kuch observations:

- Box `0` aur box `n - 1` jagah badalte hain. Phir box `1` aur box `n - 2`. Har jodi ka jod `n - 1` hai.
- Har swap ek saath **do** boxes theek karta hai, isliye lagbhag `n / 2` swaps hi chahiye.
- Jab dono indexes mil jaayein ya ek doosre ko paar kar lein, har jodi ho chuki hai.

### Brute force

Pehla idea: ek backwards loop se ulti copy banao, phir use wapas copy karo.

```python
b = []
i = n - 1
while i >= 0:
    b.append(a[i])
    i -= 1
for j in range(n):
    a[j] = b[j]
```

Ye sahi hai aur `O(n)` hai. Par isme size `n` ka doosra array `b` chahiye, yaani doosri shelf. Kaam kehta hai ki jo ek shelf hai usi par kaam karo. Chalo swaps wahin karte hain.

### Optimal

Hum lesson wale **two pointers** lete hain: `left` `0` se shuru hota hai, `right` `n - 1` se. Jab tak `left < right` hai, hum `a[left]` aur `a[right]` swap karte hain, phir dono ko andar laate hain.

```python
def reverse_shelf(a):
    left = 0
    right = len(a) - 1
    while left < right:
        tmp = a[left]
        a[left] = a[right]
        a[right] = tmp
        left += 1
        right -= 1
```

Chalo `4 18 7 25 11 9` par haath se chalate hain, jahan `n = 6`, index `0` se shuru karke:

- `left = 0`, `right = 5`: `4` aur `9` swap. Shelf ab `9 18 7 25 11 4` hai.
- `left = 1`, `right = 4`: `18` aur `11` swap. Shelf ab `9 11 7 25 18 4` hai.
- `left = 2`, `right = 3`: `7` aur `25` swap. Shelf ab `9 11 25 7 18 4` hai.
- Ab `left = 3` aur `right = 2`. `left < right` false hai, to loop 3 swaps ke baad ruk jaata hai.

`3 3 50 8 1` par loop `(0, 4)` aur `(1, 3)` swap karta hai, phir `left = right = 2` aur ruk jaata hai. `50` beech me hi rehta hai, jo sahi hai.

Ek galat raasta jo dekhna chahiye: "Kyun na `i` ko `0` se `n - 1` tak chalayein aur `a[i]` ko `a[n - 1 - i]` se swap karein?" Chalo `10 20 30 40` par aazmaate hain. `i = 0` aur `i = 1` ke baad `40 30 20 10` milta hai. Par phir `i = 2` boxes `2` aur `1` ko wapas swap karta hai, aur `i = 3` boxes `3` aur `0` ko wapas. Hum `10 20 30 40` par khatam karte hain, wahi shelf jisse shuru kiya tha. **Seekh: swap se reverse sirf pehle aadhe hisse par chalta hai. Jab dono indexes milein, ruk jao.**

Ek aur galti khud swap me hai. `a[left] = a[right]; a[right] = a[left];` likhne se purana `a[left]` kho jaata hai, aur dono boxes ko right wali price mil jaati hai. **Hume teesra variable `tmp` chahiye.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `right` `n - 1` se shuru hota hai, `n` se nahi? Haan.
- Kya loop ka test `left < right` hai, taaki har jodi ek hi baar swap ho? Haan.
- Kya `a[left]` ko overwrite karne se pehle `tmp` me bachaate hain? Haan.
- Kya har kadam par **dono** indexes hilte hain? Haan.
- Kya 1 box wali shelf loop chhod deti hai? Haan, `0 < 0` false hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko swap-dar-swap chalte dekhte hain, dono shelves ke liye.

[[visual:reverse-shelf-dry-run]]

### Time complexity kya hai?

Har shelf ko `n / 2` swaps chahiye, aur har swap teen assignments hai, to time complexity har shelf ke liye `O(n)` hai. Saari shelves mila kar ye `O(sum of n)` hai, zyada se zyada `10^5` kadam.

### Space complexity kya hai?

`O(1)` extra: do indexes aur ek `tmp`. Brute force ko copy ke liye `O(n)` chahiye tha.

### Dilchasp observations

- Ek swap do boxes theek karta hai, isliye loop sirf aadhe array par chalta hai.
- Har kadam me `left + right` `n - 1` hi rehta hai, wahi niyam jo `a[i]` aur `a[n - 1 - i]` ka hai.
- In place memory bachaata hai, par purana kram chala jaata hai. Agar caller ko wo chahiye, to pehle copy bana lo.

### Aam galtiyan

- Saare `n` boxes par loop chalana: doosra aadha har jodi ko wapas swap kar deta hai.
- `right` ko `n` se shuru karna: box `n` hota hi nahi. Java `ArrayIndexOutOfBoundsException` deta hai; C++ chupchap kachra padhta hai.
- `tmp` ke bina swap karna, jisse ek price kho jaati hai.
- C++ me `&` ke bina `vector<int> a` lena: function apni copy ulti karta hai aur main purani shelf print karta hai.

### Edge cases jo hamare tests jaanchte hain

1 aur 2 boxes wali shelves, har price barabar, aisi shelves jo dono taraf se ek jaisi padhi jaayein, even aur odd lambai, `10^4` chhoti shelves, aur `10^5` boxes ki ek lambi shelf.

### Interview follow-ups

- "Sirf pehle `k` boxes ulte karo." Wahi loop, `right = k - 1` ke saath.
- "Ek string ko in place ulta karo." String characters ka array hai; wahi two pointers kaam karte hain.

**Reflection naye idea ko purane se jodta hai: in place reverse wahi purani `a[i]` aur `a[n - 1 - i]` ki jodi hai, bas pehle aadhe hisse ke liye.**
