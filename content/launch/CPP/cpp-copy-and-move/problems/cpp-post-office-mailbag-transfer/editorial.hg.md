## Samasya

**Kaunsi class ek array ki malik hai aur paanchon special operations mein sahi chalti hai?**

```text
Input     Output
2 3       3 5 7 1
1 1 3 5   3 5 7 0 -1 -1 1
3 2 1     3 5 7 3 5 7 1
3 2 2     left 0
```

Naya bag ek array banata hai. Use jagah 2 par move karne se wahi ek array rehta hai aur jagah 1 khali ho jaati hai. Self move kuch nahi karta.

## Samasya samjho

- Copy naya array banata hai, move kabhi nahi.
- Har step ke baad arrays ki ginti leak aur shared array dono pakad leti hai.

> **Note:** jis bag se move hua wo bhi theek khali bag rehna chahiye, kyunki wo dobara use hota hai.

## Hal tak pahuncho

### Example 1: bhare bag par move

Bag A mein 5, 6 aur bag B mein 40. `A = std::move(B)` pehle A ke do codes free karta hai, phir A B ka pointer aur size 1 leta hai. B ko null pointer aur size 0 milta hai. Ek hi array bacha, aur baad mein `B = std::move(B)` bhi aisa hi chhodta hai.

**Kyun ye example?** target ke purane array ka koi aur malik nahi, isliye use abhi free karna hai.

### Brute force

Move assignment mein codes copy karo aur source array delete karo. Output same hai, par 200000 codes ke 25000 moves arbon copies hain.

### Optimal

Copy constructor tabhi allocate karta hai jab copy karne ko kuch ho. Copy assignment ek copy banakar use move assign karta hai, to fail hua `new` kuch nahi bigaadta. Dono move functions pointer aur size lete hain aur source reset karte hain; move assignment pehle khud ko check karta hai aur apna array free karta hai.

## Code likho

Ek `Mailbag` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) a move, O(len) a copy hai aur extra space O(k * len) hai.

Aam galti: self check chhod dena, to `a = std::move(a)` ekmaatra array delete kar deta hai aur codes kho jaate hain.

**Paanchon ke liye poochho ki baad mein array ka malik kaun hai.**
