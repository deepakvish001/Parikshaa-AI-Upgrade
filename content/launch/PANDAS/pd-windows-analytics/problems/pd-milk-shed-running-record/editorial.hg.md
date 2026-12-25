## Samasya

**Har din ke liye pichhle k dino ka average aur ab tak ki sabse badi value do.**

```text
Input        Output
1            4.0000 4
5 3          7.0000 10
4 10 1 1 1   5.0000 10
             4.0000 10
             1.0000 10
```

k = 3 ke saath din 4 par 10, 1, 1 dikhte hain aur average 4 hai, par best saare dino se aata hai aur 10 hai.

## Samasya samjho

- Average purane din bhool jaata hai; best kabhi nahi bhoolta.
- Shuru ke dino mein k se kam rows hain, phir bhi jawab chahiye.

> **Note:** default mein `rolling(k)` tab tak value nahi deta jab tak k rows na ho jaayein.

## Hal tak pahuncho

### Example 1: chhota shed

Litres 2, 8, 5 aur k = 2 lo. Din 1 par ek hi row hai, to avg 2 aur best 2. Din 2 par 2 aur 8 ka average 5, best 8. Din 3 par 2 bahar, 8 aur 5 ka average 6.5, best 8 hi.

**Kyun ye example?** isme chhoti pehli window bhi dikhti hai aur na girne wala best bhi.

### Brute force

Har din pichhli k rows slice karke average lo, aur maximum ke liye saare din peeche dekho. 20000 din aur bade k par ye karodon steps hain.

### Optimal

Rolling window mein ek row andar aati hai aur ek bahar jaati hai, to sum update hota hai aur har din ka kaam constant hai. `min_periods=1` se shuru ke din jitna hai usse jawab dete hain. Running maximum `cummax()` ya `expanding().max()` hai, jise sirf pichhla maximum aur nayi value chahiye.

## Code likho

Input padho, `milk_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: dono numbers ke liye ek hi window lagana, jisse accha din k din baad bhool jaata hai.

**Fixed window bhoolti hai, badhti window yaad rakhti hai.**
