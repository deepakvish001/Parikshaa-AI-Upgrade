## Samasya

**Kaunsa ek template teeno wards deta hai, aur kuch na bolne par `int` aur 4 beds leta hai?**

```text
Input      Output
5          YES 3
1 A 7      YES 3
2 A ravi   YES 2
1 A 9      7 3
1 D        EMPTY 2
3 D
```

Token 7 aur 9 ward 1 mein aur `ravi` ward 2 mein jaate hain. Ward 1 ka discharge 7 deta hai, jo purana token hai. Ward 3 khaali hai, isliye `EMPTY` aur 2 print hota hai.

## Samasya samjho

- Teeno wards mein sirf type aur beds ki ginti alag hai.
- Mana kiya gaya patient bhula diya jaata hai aur baad mein kabhi bahar nahi aata.
- Har jawab ke ant mein usi ward ke khaali beds hote hain.

> **Note:** `Ward<>` mein yahan angle brackets phir bhi chahiye, kyunki wo batate hain ki template ki baat ho rahi hai.

## Hal tak pahuncho

### Example 1: line ghoom kar chalti hai

2 beds ka ward lo. 5 aur 6 admit karo: jagah 0 aur 1 bhar gayi aur sabse purana jagah 0 par hai. Discharge 5 deta hai aur purana ab jagah 1 par hai. 8 admit karo: wo `(1 + 1) % 2` yaani jagah 0 par jaata hai, jo abhi khaali hui. Agle do discharge 6 aur phir 8 dete hain.

**Kyun ye example?** naye patient ki array wali jagah patients ki ginti ke barabar nahi hoti.

### Brute force

Ek `vector` rakho aur har discharge par pehla element mitao. Ye sahi hai, par har erase baaki sabko khiskata hai. Zyada se zyada 4 beds mein kharcha kam hai; bade ward mein ye dheema hota.

### Optimal

Dono parameters default ke saath likho: `class T = int` aur `int N = 4`. `N` compile ke time pata hota hai, isliye `T bed[N]` object ke andar ek normal array hai. `head` yaani sabse purane patient ki jagah, aur `used` yaani ginti rakho. Naya patient `(head + used) % N` par jaata hai, aur discharge `head` ko ek kadam aage karta hai.

## Code likho

Ek `Ward` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(N) hai.

Aam galti: class ke andar `N` ki jagah 4 likh dena; phir 2 beds wala ward 4 beds wale ki tarah chalta hai.

**Default sirf wahi bharta hai jo template use karne wala chhod deta hai.**
