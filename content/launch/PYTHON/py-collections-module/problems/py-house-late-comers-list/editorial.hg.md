## Samasya

**Kin names ke counts sabse bade hain, jab place `k` par tie ho to sab andar aayein?**

```text
Input                           Output
2                               neha 2
neha ravi neha aman ravi zoya   ravi 2
```

Neha aur Ravi dono ki do entries hain aur do jagah bhar dete hain. Neha pehle hai kyunki uski pehli entry pehle aayi thi.

## Samasya samjho

- Har late entry ke liye naam ek baar aata hai.
- Barabar counts ka order pehli entry se tay hota hai, alphabet se nahi.
- Notice `k` se lamba ho sakta hai.

> **Note:** `k` jagahon ki ginti hai, par aakhri jagah share ho sakti hai.

## Hal tak pahuncho

### Example 1: teen log doosri jagah share karte hain

Maano `k = 2` hai aur entries `uma dev dev sam uma lia dev` hain. Counts hain uma 2, dev 3, sam 1, lia 1. Count ke order mein: dev 3, uma 2, sam 1, lia 1. Doosre pair ka count 2 hai, isliye sirf 2 ya zyada wale bachte hain: dev aur uma. `k = 3` ho to teesra count 1 hai, aur sam aur lia dono aa jaate hain.

**Kyun ye example?** kaatne ka faisla count se hota hai, position se nahi, isliye barabar walon ke saath ek jaisa vyavhaar hota hai.

### Brute force

Dictionary mein gino, phir baar baar bacha hua sabse bada count dhundho. Hazaaron alag names hon to har search sab par chalti hai, yaani quadratic.

### Optimal

`Counter(names)` ek pass mein sab gin leta hai. Bina argument wala `most_common()` saare pairs count ke order mein deta hai, aur barabar counts wale pairs pehli baar dikhne ka order rakhte hain. Agar pairs `k` se zyada nahi to sab return karo. Warna pair number `k` ka count padho aur utne ya usse zyada count wala har pair rakho.

## Code likho

Input padho, `late_list` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + d log d) hai aur extra space O(d) hai.

Aam galti: `most_common(k)` use karna, jo theek `k` pairs deta hai aur same count wale baaki chupchaap chhod deta hai.

**Fair top list ke liye k-vi value se kaato, k-vi position se nahi.**
