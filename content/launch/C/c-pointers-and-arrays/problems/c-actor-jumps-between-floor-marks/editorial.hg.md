## Samasya

**Pointer ko line par kaise chalayein ki wo kabhi line se bahar na jaaye?**

```text
Input       Output
5 3         3 1
0 0 0 0 0   4 1
2 1 -3      1 1
```

Jumps 2, 1 aur -3 teeno paanch marks ke andar rehte hain, isliye actor 3, 4 aur 1 par jaata hai, har ek par pehli baar.

## Samasya samjho

- Pehla output number marks ko 1 se ginta hai.
- Doosra is call ke 1 jodne ke baad ka count hai.
- Ignore hua jump bhi actor wale mark mein 1 jodta hai.

> **Note:** `d` ek billion tak ho sakta hai, line se bahut lamba.

## Hal tak pahuncho

### Example 1: ek zyada lamba jump

Chaar marks lo aur actor mark 3 par, to `at - first` 2 hai. 2 ka jump index 4 maangta hai, par aakhri index 3 hai. Test `d >= n - i` yaani `2 >= 2`, isliye pointer wahin rehta hai. -2 ka jump index 0 maangta hai: `d < -i` yaani `-2 < -2` galat, isliye actor mark 1 par jaata hai.

**Kyun ye example?** dono kinare try hote hain, ek thoda bahar aur ek theek andar.

### Brute force

Pointer ko ek ek mark chalao jab tak jump khatam ho ya kinara aa jaaye, zaroorat ho to wapas karo. 2 marks ka jump theek hai, par har lambe jump mein 2000 steps tak lagte hain.

### Optimal

Ek array ke pointers ghataye ja sakte hain, aur jawab elements ginta hai, bytes nahi. To `i = at - first` actor ka index hai. `d` ko `-i` aur `n - i` se compare karo, pointer mein jode bina. Dono test pass karne wala jump hi `at + d` deta hai. Caller lautaye hue pointer se likhta hai, isliye asli count badalta hai.

## Code likho

Input padho, `moveActor` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: pehle `at + d` banana aur baad mein check karna. Array se door wala pointer C mein pehle hi undefined behaviour hai, chahe use kabhi na padho.

**Pehle index check karo, phir pointer hilao.**
