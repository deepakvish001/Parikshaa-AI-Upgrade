## Samasya

**String pointers ki table ko text chhue bina kaise badlen aur search karen?**

```text
Input            Output
3 3 3            1
poha upma idli   upma
1 2 3            upma poha idli
3 3 3            idli idli idli
1 1 1 2
2 1 idli
3 1 1
```

Swap board 1 ke pehle do pointers badalta hai. Phir ek din idli dikhata hai, din 1 upma dikhata hai, aur board 2 pehle jaisa hai.

## Samasya samjho

- Har din ek `char *` hai, isliye do dinon mein same address ho sakta hai.
- `strcmp` letters compare karta hai; `==` sirf addresses compare karta hai.

> **Note:** jo word ginna hai wo cards se alag buffer mein hai, isliye `==` use kabhi match nahi karega.

## Hal tak pahuncho

### Example 1: ek shared card

Cards `tea` aur `jam` lo, din 1 `tea` ko aur din 2 `jam` ko point karta hai. Swap ke liye din 1 ka address ek `char *` mein rakho, din 2 ko din 1 mein copy karo, phir rakha hua address din 2 mein daalo. Cards par ab bhi `tea` aur `jam` likha hai, isliye `tea` ko point karne wala doosra board ab bhi `tea` hi dikhata hai.

**Kyun ye example?** isse dikhta hai ki addresses hilana text share karne walon ke liye safe hai, letters hilana nahi.

### Brute force

Har din ke liye card number rakho aur numbers ke peeche ke naam compare karo. Kaam wahi hai, bas pointers ki jagah indexes hain, aur yahan speed kaafi hai.

### Optimal

Swap teen pointer assignments hai, naam kitne bhi lambe hon. Count `n` entries par chalta hai aur har ek par `strcmp` lagata hai; `strcmp` `0` tabhi deta hai jab dono strings aakhri letter tak barabar hon.

## Code likho

Input padho, `swap_days` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(1) hai.

Aam galti: do din swap karne ke liye `strcpy` se letters copy karna. Un cards ko point karne wale baaki din bhi badal jaate hain. Doosri galti sirf shuru ke kuch letters compare karna hai.

**Strings ki table mein addresses hote hain: addresses ko sajao, text ko waise hi rehne do.**
