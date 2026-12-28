## Samasya

**Sabse badi barabar hidden width dhoondho jiske parameters budget mein aayein, aur batao kitna bachta hai.**

```text
Input          Output
3              6 7
4 3 2 1 100    8 4
10 2 1 0 100   0 10
5 5 3 1 10
```

4 inputs, 3 outputs aur do hidden layers ke saath ginti `h*h + 9*h + 3` hai. Width 6 par ye 93 hai aur 7 par 115.

## Samasya samjho

- Do hidden layers ke beech `h * h` weights hote hain.
- Bias ho to output layer mein `c` numbers aur hote hain, `h` kuch bhi ho.
- Kuch na aaye to poora budget bachta hai.

> **Note:** Isi wajah se gehre aur chaude networks memory itni jaldi bharte hain: dugni width ko lagbhag chaar guna parameters chahiye.

## Hal tak pahuncho

### Example 1: ek chhota checker

2 inputs, 1 output, 3 hidden layers, bias nahi, budget 50 lo. Ginti `2*h*h + 3*h` hai. Root ke andar 9 + 400 = 409 hai, jiska whole root 20 hai. Phir (20 - 3) // 4 = 4. Width 4 ko 32 + 12 = 44 chahiye aur 6 bachte hain; width 5 ko 65 chahiye.

**Kyun ye example?** Root whole nahi hai, isliye neeche round karne ke dono step dikhte hain.

### Brute force

Har width try karna sahi hai, par billion billion ke budget par width 100 million se aage ja sakti hai, aur ek hidden layer to isse bhi bahut zyada deti hai.

### Optimal

Layers ko jod kar $a h^2 + b h + k$ banao, jahan `a = depth - 1`, `b = d + c + bias * depth` aur `k = bias * c`. `h` ko `math.isqrt` aur whole-number division se nikaalo, jo exact hain. `depth` 1 ho to square hai hi nahi, isliye `b` se divide karo.

## Code likho

Input padho, `widest_hidden` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for each case hai aur extra space O(1) hai.

Aam galti: Decimal square root lena. Tab poore network se ek kam budget bhi kaafi lagta hai.

**`h` ko khula rakh kar gino, phir ginti ko `h` ke liye solve karo.**
