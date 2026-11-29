## Samasya

**Hume `n` book codes ka ek rack aur ek number `k` milta hai. Hume sirf pehle `k` codes ulte karne hain, usi array ke andar, ek function `reverseFirstK(a, k)` se, aur box `k` se aage ka har code apni jagah chhodna hai.**

```text
Input                    Output
10 7                     6 11 8 2 14 9 5 3 17 12
5 9 14 2 8 11 6 3 17 12
```

Pehle saat codes ghoom jaate hain: `5 9 14 2 8 11 6` ban jaata hai `6 11 8 2 14 9 5`. Aakhri teen, `3 17 12`, nahi hilte.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` codes ka ek array `a` aur ek number `k` milta hai.
- Sirf boxes `0` se `k - 1` badalte hain. **Boxes `k` se `n - 1` hilne nahi chahiye.** Yahi zaroori hissa hai.
- Hum `a` ko **in place** badalte hain. Function kuch return nahi karta.
- Dohraaye hue codes rehte hain. Do barabar codes dono print hote hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void reverseFirstK(vector<int>& a, int k) {
    int left = 0;
    int right = k - 1;
    // swap pairs from both ends of the part, inwards
}
```

Ye lesson wala in place reverse hai. Nayi baat sirf ye hai ki `right` kahan se shuru hota hai.

### Array ke baare me sawaal

- Kya rack khaali ho sakta hai? **Nahi**. `n` kam se kam 1 hai.
- Kitna lamba ho sakta hai? **10^5 tak**.
- Kya do codes barabar ho sakte hain? **Haan**.

### k ke baare me sawaal

- Kya `k` 0 ho sakta hai? **Nahi**. Kam se kam 1 hai.
- Kya `k` `n` se bada ho sakta hai? **Nahi**. Zyada se zyada `n`.
- Kya `k` `n` ke barabar ho sakta hai? **Haan**. Tab poora rack ulta hota hai. Ye case yaad rakho.

### Output ke baare me sawaal

- Ek line, single spaces, saare `n` codes. Harness hamare liye `a` print karta hai.

> **Note:** `k` ke baare me "1 se n tak" wale sawaal boring nahi hain. Dono sire, `k = 1` aur `k = n`, wahi jagah hain jahan off-by-one bugs rehte hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
k = 7:  5 9 14 2 8 11 6 3 17 12  ->  6 11 8 2 14 9 5 3 17 12
```

**Kyun ye example?** `k` odd hai aur `n` se chhota. Hume ek beech wali value dikhti hai jo rehti hai, aur ek poonch jo hilni nahi chahiye.

```text
k = 5:  31 4 4 18 1000000  ->  1000000 18 4 4 31
```

**Kyun ye example?** `k = n`. Hissa poora rack hai, isliye aakhri box jise hum chhoote hain wo box `n - 1` hai. Isme ek dohraya hua code bhi hai.

```text
k = 1:  9 4  ->  9 4
```

**Kyun ye example?** Ek box ka hissa. Swap karne ko kuch nahi, isliye loop nahi chalna chahiye.

Hum pehla example haath se chalayenge: das boxes, saat ka hissa, aur teen boxes jo rukne chahiye. Isme main idea aur poonch dono aa jaate hain.

Kuch observations:

- Hissa boxes `0` se `k - 1` tak hai. Uska aakhri box `k - 1` hai, `k` **nahi**.
- Box `0` ki jodi box `k - 1` se hai, box `1` ki box `k - 2` se. Har jodi ka jod `k - 1` hai.
- Har swap do boxes theek karta hai, isliye lagbhag `k / 2` swaps chahiye. Poonch ka koi kharcha nahi.

### Brute force

Pehla idea: pehle `k` codes ko ulta ek nayi list me copy karo, phir unhe wapas copy karo.

```python
b = []
i = k - 1
while i >= 0:
    b.append(a[i])
    i -= 1
for j in range(k):
    a[j] = b[j]
```

Ye sahi hai aur `O(k)` hai. Par ye size `k` ka doosra array banata hai. Wahi kaam swaps aur ek extra variable se ho sakta hai.

### Optimal

Hum hisse par **two pointers** lete hain: `left` `0` se shuru hota hai, `right` `k - 1` se. Jab tak `left < right` hai, `a[left]` aur `a[right]` swap karo, phir dono ko andar laao.

```python
def reverse_first_k(a, k):
    left = 0
    right = k - 1
    while left < right:
        tmp = a[left]
        a[left] = a[right]
        a[right] = tmp
        left += 1
        right -= 1
```

Chalo `5 9 14 2 8 11 6 3 17 12` par `k = 7` ke saath haath se chalate hain, index `0` se shuru karke:

- Shuru: `left = 0`, `right = 6`.
- Boxes `0` aur `6` swap: `5` aur `6`. Ab `6 9 14 2 8 11 5 3 17 12`.
- `left = 1`, `right = 5`: `9` aur `11` swap. Ab `6 11 14 2 8 9 5 3 17 12`.
- `left = 2`, `right = 4`: `14` aur `8` swap. Ab `6 11 8 2 14 9 5 3 17 12`.
- `left = 3`, `right = 3`. `left < right` false hai, to hum rukte hain. `2` box `3` me rehta hai.

Boxes `7`, `8` aur `9` ko kabhi chhua nahi gaya. Ye expected output se milta hai.

Ek galat raasta jo dekhna chahiye: "`right` ko `k` se shuru karo, kyunki hisse me `k` boxes hain." Chalo `10 20 30 40 50` par `k = 3` ke saath aazmaate hain. Pehla swap boxes `0` aur `3` ka hai: `40 20 30 10 50` milta hai. Phir `left = 1`, `right = 2`: `40 30 20 10 50` milta hai. Sahi jawab `30 20 10 40 50` hai. Box `3` hisse ke bahar tha, phir bhi hil gaya. Aur `k = n` par `right = n` koi box hi nahi: Java `ArrayIndexOutOfBoundsException` deta hai, C++ aisi memory padhta hai jo uski nahi. **Seekh: `k` boxes ka hissa index `k - 1` par khatam hota hai. Boxes `1` se gino, par naam `0` se do.**

Ek aur galti galat sire ko ulta karna hai: `n - k` aur `n - 1` se shuru karna **aakhri** `k` kitaabein ulta karta hai. `k = n` par ye kismat se sahi jawab deta hai, isliye ise pakadne ke liye `k < n` wala test chahiye.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `right` `k - 1` se shuru hota hai, `k` ya `n - 1` se nahi? Haan.
- Kya loop ka test `left < right` hai, taaki har jodi ek hi baar swap ho? Haan.
- Kya `a[left]` ko overwrite karne se pehle `tmp` me bachaate hain? Haan.
- Kya index `k` ya usse aage ka koi box chhua jaata hai? Nahi.
- `k = 1` par kya loop chhoot jaata hai? Haan, `0 < 0` false hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko swap-dar-swap chalte dekhte hain.

[[visual:reverse-first-k-dry-run]]

### Time complexity kya hai?

Loop `k / 2` swaps karta hai aur har swap teen assignments hai, isliye time complexity `O(k)` hai, zyada se zyada `O(n)`. Rack padhna aur print karna to waise bhi `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: do indexes aur ek `tmp`. Brute force ko apni copy ke liye `O(k)` chahiye tha.

### Dilchasp observations

- Kisi bhi hisse `lo` se `hi` ko ulta karna wahi loop hai, `left = lo` aur `right = hi` ke saath. Ye problem hissa `0` se `k - 1` hai.
- Har kadam me `left + right` `k - 1` hi rehta hai.
- Aise teen hisse-reversal milkar ek rotation banate hain. Ise hum `rotate-huge-k` me use karenge.

### Aam galtiyan

- `right` ko `k` se shuru karna: galat jodiyan, aur `k = n` par out-of-bounds box.
- `i` ko saare `k` boxes par chalana aur `a[i]` ko `a[k - 1 - i]` se swap karna: doosra aadha sab wapas swap kar deta hai.
- Pehle `k` ki jagah aakhri `k` ulta karna.
- C++ me `&` ke bina `vector<int> a` lena: function ek copy badalta hai.

### Edge cases jo hamare tests jaanchte hain

`k = 1`, `k = 2`, `k = n` (even aur odd), har code barabar, aisa rack jahan pehla aur aakhri hissa ek jaisa dikhe, aur `10^5` kitaabon wale racks jahan `k` chhota, aadha aur poora hai.

### Interview follow-ups

- "`k` boxes ka har block ulta karo." Wahi loop boxes `0` se `k - 1` par chalao, phir `k` se `2k - 1` par, aur aise hi aage.
- "Boxes `l` se `r` tak ulta karo." `left = l`, `right = r` se shuru karo.

**Reflection naye idea ko purane se jodta hai: array ke ek hisse ko ulta karna poore reverse jaisa hi hai, bas right end alag hai, aur wo end `k - 1` hai.**
