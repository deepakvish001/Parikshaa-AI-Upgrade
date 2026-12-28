## Samasya

**Numbers ki har jodi ke liye batao ki tay aur relative tolerance ke hisaab se dono kaafi paas hain ya nahi.**

```text
Input                Output
2                    1 0 1
3 0.01 0.5           1 0 0 0
100.00 100.00 2.00
100.75 102.00 2.50
4 0.01 0.5
inf inf nan -inf
inf 5.00 nan inf
```

Jodi 100 aur 100.75 mein 1.0075 tak ka farq chalega aur farq 0.75 hai, isliye 1. Jodi 100 aur 102 mein 1.02 chalega par farq 2 hai, isliye 0.

## Samasya samjho

- Chhote numbers mein `atol` kaam aata hai, bade mein `rtol`; dono maatra mein se badi wali chalti hai.
- `inf` theek `inf` ke barabar hai, use tolerance nahi chahiye.
- `nan` ko kisi se bhi milao, khud se bhi, jawab `False` hai.

> **Note:** Machine learning program ka har test floats ko aise hi milata hai. Seedha `==` sahi jawab ko bhi fail kar deta.

## Hal tak pahuncho

### Example 1: do shopping bills

rtol 0.1 aur atol 1 lo. 4 aur 4.8 mein hissa 0.48 hai, isliye 1 allowed hai; farq 0.8 theek hai. 50 aur 54 mein hissa 5.4 hai; farq 4 theek hai. 4 aur 8 mein sirf 1 allowed hai; 4 zyada hai.

**Kyun ye example?** Wahi farq, 4, badi jodi ke liye theek hai aur chhoti ke liye zyada.

### Brute force

Jodiyan ek ek karke kuch `if` lines se dekho. Sahi hai, par laakhon jodiyon par Python mein dheema hai.

### Optimal

Poore arrays par kaam karo. Farq nikalo aur har jagah do allowed maatra mein se badi lo. `inf` aur 5 mein farq aur allowed maatra dono `inf` hain, isliye rule galti se haan bolega: use sirf wahan lagao jahan dono numbers finite hain. Phir bilkul barabar jodiyan jodo, jisse `inf` aur `inf` wapas aa jaate hain.

## Code likho

Input padho, `close_enough` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `np.isclose` ka rule padhe bina use lagana. Wo dono tolerance jodta hai aur hissa sirf `b` ka leta hai, isliye zyada maan leta hai.

**Poocho ki do floats kitne door hain, ye nahi ki wo ek hi hain ya nahi.**
