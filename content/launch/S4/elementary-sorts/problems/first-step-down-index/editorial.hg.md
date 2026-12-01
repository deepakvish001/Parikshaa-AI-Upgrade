## Samasya

**`n` integers `a[1..n]` diye hain. Pehli position `i` print karo jahan `a[i] > a[i + 1]`, ya 0 agar aisi koi position nahi, yaani list pehle se non-decreasing hai.**

```
Input:
8
-3 0 0 4 9 7 12 15

Output:
5
```

Pairs `-3, 0`, `0, 0`, `0, 4` aur `4, 9` sab order me hain. Position 5 ka pair `9, 7` hai, aur 9, 7 se bada hai. Yahi pehla step down hai, to hum 5 print karte hain.

Ye wahi check hai jisse har sort khatam hota hai. Bubble, selection ya insertion sort ke baad tum pakka karna chahte ho ki list sach me sorted hai. Aur agar nahi hai, to jahan wo pehli baar toot-ti hai, wahi debugging ka sabse accha suraag hai.

## Samasya samjho

Seedhe code par mat koodo. Pehle saaf karo ki yahan "sorted" ka matlab kya hai.

**Non-decreasing** ka matlab hai har value apne theek baad wali value se zyada nahi: `a[1] ≤ a[2] ≤ ... ≤ a[n]`. Barabar padosi allowed hain. To `2 2 5` non-decreasing hai, aur sirf wo pair order todta hai jisme left value **strictly badi** ho.

Statement ko tod kar dekho:

- **Step down padosiyon ka ek pair hai.** Position `i` ka matlab pair `a[i]`, `a[i + 1]`. To `i` 1 se `n - 1` tak jaata hai, kabhi `n` tak nahi.
- **Hume pehla chahiye.** Agar 3 step downs hain, to sabse chhote `i` wala print hota hai.
- **0 ka matlab "pehle se sorted".** Position 0 hoti hi nahi, to 0 kabhi kisi asli step down se confuse nahi ho sakta.
- **Positions 1-based hain.** Chahe code ke andar tumhara array index 0 se shuru ho.

Hal ka dhaancha:

```
read a -> walk the neighbour pairs from the left -> first pair with left > right -> print its i, or 0
```

> **Note:** Interview me code se pehle exact condition bol kar batao: "step down hai `a[i] > a[i + 1]`, strictly bada". Is task ke aadhe galat jawab isi ek symbol se aate hain.

### Input ke sawaal

- Kitni values? **1 se 5 · 10^4.** `n = 1` me koi pair hi nahi.
- Ek value kitni badi? **-10^9 se 10^9.** Ye `int` me aa jaati hai, aur hum values jodte nahi, sirf compare karte hain, to 64-bit type ki zaroorat nahi.
- Kya values dohra sakti hain? **Haan.** Repeats allowed hain aur step downs nahi hain.

### Output ke sawaal

- Kya hamesha jawab hai? **Haan:** ek position, ya 0.
- Kya 2 jawab sahi ho sakte hain? **Nahi.** "Pehla" theek ek position chunta hai.

## Hal tak pahuncho

Chalo kuch lists haath se try karte hain.

**Example 1:** `-3 0 0 4 9 7 12 15` → 5.

**Kyun ye example?** Isme step down se pehle barabar values ka ek pair hai, aur uske baad acche pairs. Jo checker barabar values ko galat maanta hai wo bahut jaldi, 2 par, ruk jaata hai.

**Example 2:** `2 2 5 5 5 8` → 0.

**Kyun ye example?** Ye sorted hai, bahut saare repeats ke saath. Ye check karta hai ki jab walk ko kuch nahi milta to jawab 0 aata hai.

**Example 3:** `10 4 6 1 8` → 1.

**Kyun ye example?** Isme 2 step downs hain, 1 par aur 3 par. Sirf pehla ginta hai. Ye jawab ko position 1 par bhi rakhta hai, jahan 0-based index 0 print karega, jo sorted list ka jawab hai.

Example 1 ko shuru se chalate hain:

- `i = 1`: `-3 ≤ 0`, theek.
- `i = 2`: `0 ≤ 0`, theek. Barabar allowed hai.
- `i = 3`: `0 ≤ 4`, theek.
- `i = 4`: `4 ≤ 9`, theek.
- `i = 5`: `9 > 7`. Step down. Jawab 5, aur hum ruk jaate hain.

### Brute force

"List kahan sorted hona band karti hai?" ka sabse seedha matlab ye hai: har length ke liye check karo ki list ka utna hissa sorted hai ya nahi. `i = 1, 2, ..., n - 1` ke liye pehli `i + 1` values lo, ek copy sort karo, aur original se milao. Jo pehla prefix pehle se sorted nahi hai, wo `i` par step down ke saath hi khatam hona chahiye, kyunki usse pehle wala chhota prefix sorted tha.

```
for i = 1 to n - 1:
    p = a[1..i+1]
    if sorted(p) != p: print i, stop
print 0
```

Ye sahi hai, par har check `n` tak values sort karta hai. 5 · 10^4 values ki sorted list par ye lagbhag `n² log n / 2`, karib 2 · 10^10 steps karta hai. Bahut slow, aur ye wahi kaam baar baar dohraata hai: har prefix me usse pehle wala prefix shaamil hai.

Ab lalchaane wala galat mod. "Ek baar copy sort karo aur pehli position dhoondho jahan copy aur list alag hain." Ye same cheez lagti hai. **Par ye galat jawab deta hai!** `2 2 1` try karo. Sorted copy `1 2 2` hai, aur pehla fark position 1 par hai. Par `2 ≤ 2` theek hai; asli step down position 2 par hai, pair `2, 1`. Sorted list se pehla fark batata hai ki koi value apni aakhri jagah se bahar kahan hai, ye nahi ki order pehli baar kahan toot-ta hai.

> **Note:** Do sawaal jo ek jaise lagte hain unke jawab alag ho sakte hain. "Pehli value kaunsi hai jo apni sorted jagah par nahi?" aur "pehla pair kaunsa hai jo order se bahar hai?" `2 2 1` par alag hain. Apne idea ko 3 values ke aise case par test karo jahan dono alag ho sakte hain.

### Optimal

Dekho brute force asal me kya seekhta hai. Prefix 1..i sorted tha, aur hum 1 value jodte hain. Naya prefix tabhi sorted hai jab nayi value purani aakhri value se kam na ho: `a[i] ≤ a[i + 1]`. To hume bas har value ko uske right padosi se compare karna hai, ek baar, left se, aur pehle pair par rukna hai jisme `a[i] > a[i + 1]`.

```cpp
int ans = 0;
for (int i = 1; i < n; i++) {
    if (a[i] > a[i + 1]) {  // strictly greater
        ans = i;
        break;              // the first one, so stop
    }
}
```

```java
int ans = 0;
for (int i = 1; i < n; i++) {
    if (a[i] > a[i + 1]) {  // strictly greater
        ans = i;
        break;              // the first one, so stop
    }
}
```

Dono 1-based array `a[1..n]` use karte hain, to print kiye gaye `i` ko badalna nahi padta. Loop `i = n - 1` par khatam hota hai, kyunki aakhri pair `a[n - 1], a[n]` hai; `i = n` tak jaana `a[n + 1]` padhega, jo list ke bahar hai. `n = 1` par loop chalta hi nahi aur 0 print hota hai.

Is task me brute force aur optimal ek hi jawab dete hain; optimal bas brute force hai jisse dohraaya hua kaam hata diya gaya. Har pair ek baar dekha jaata hai.

## Code likho

Pehle sanity checks:

- Kya condition `a[i] > a[i + 1]` hai, `>=` nahi?
- Kya loop pehle step down par rukta hai?
- Kya loop sirf `n - 1` tak jaata hai?
- Kya print hui position 1-based hai?
- Kya kuch na milne par 0 print hota hai, `n = 1` ko milakar?

[[code-tabs]]

C++, Java aur C values ko `n + 1` size ke 1-based array me rakhte hain. Python aur JavaScript 0-based list use karte hain aur `i = 1 .. n - 1` ke liye `a[i - 1]` ko `a[i]` se compare karte hain, jo positions `i` aur `i + 1` wala hi pair hai. Java numbers ko `In` reader se padhta hai, jo 5 · 10^4 values ke liye fast hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur dekhte hain ki checker pehle step down tak pairs par kaise chalta hai.

[[visual:step-down-dry-run]]

Position 5 se pehle ke 4 pairs pass hote hain, barabar pair `0, 0` ko milakar. Position 5 par checker ko `9 > 7` milta hai aur wo `7, 12` ya `12, 15` dekhe bina ruk jaata hai.

**Time complexity:** O(n). Zyada se zyada `n - 1` comparisons, lagbhag 5 · 10^4, jabki brute force me karib 2 · 10^10.

**Space complexity:** list rakhne ke liye O(n). Tum padhte waqt har value ko pichhli value se compare karke sirf 1 number bhi rakh sakte ho, jo O(1) hai.

Dilchasp baatein:

- **Sorted hona ek local property hai.** List tabhi non-decreasing hai jab padosiyon ka har pair order me ho. Door ki values compare karne ki kabhi zaroorat nahi.
- **Early stop muft ki speed hai.** Pehle step down ke baad jawab badal nahi sakta, to walk wahin khatam hota hai.
- **Bubble sort ka early stop bhi yahi fact use karta hai.** Bina swap wala pass matlab koi padosi pair order se bahar nahi, yaani ye check 0 lautata hai.

Aam galtiyan:

- `>` ki jagah `>=`: barabar padosi step down bata diye jaate hain.
- 0-based index print karna: har jawab 1 chhota, aur position 1 ka step down 0 print karta hai.
- `break` nahi: aakhri step down pehle wale ko overwrite kar deta hai.
- 0-based array me `i < n` tak loop jo `a[i + 1]` padhta hai: end se ek kadam aage.

Tests jo edge cases cover karte hain: `n = 1`, dono order me 2 values, saari barabar values, strictly decreasing list, bilkul aakhri pair par step down, negative values, step down se theek pehle barabar values ki lambi line, aur pehle ke baad bahut saare step downs wali lists.

Interview ke follow-ups:

- **Agar list non-increasing honi chahiye to?** Condition ulti karo: `a[i] < a[i + 1]`.
- **Agar har step down batana ho to?** `break` hata do aur har `i` print karo; unki ginti batati hai ki output kitna "toota" hai.
- **Agar strictly increasing chahiye to?** Tab barabar padosi bhi galti hain: condition `a[i] >= a[i + 1]` ban jaati hai.

**List tab sorted hai jab padosiyon ka har pair order me ho, to padosi check karo, strict sign lagao, aur pehli galti par ruko.**
